<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\SocialMediaCrawlerService;
use App\Models\Policy;
use App\Jobs\CrawlSocialMediaJob;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Cache;

class SocialMediaController extends Controller
{
    protected $crawlerService;

    public function __construct(SocialMediaCrawlerService $crawlerService)
    {
        $this->crawlerService = $crawlerService;
    }

    /**
     * Crawl social media data for a policy
     */
    public function crawlData(Request $request)
    {
        $request->validate([
            'policy_id' => 'required|exists:policies,id',
            'platforms' => 'required|array',
            'platforms.*' => 'in:twitter,instagram',
            'keywords' => 'required|array',
            'keywords.*' => 'required|string|max:100',
            'date_from' => 'sometimes|date|before_or_equal:today',
            'date_to' => 'sometimes|date|before_or_equal:today|after_or_equal:date_from',
            'max_posts' => 'sometimes|integer|min:10|max:10000'
        ]);

        try {
            $policy = Policy::findOrFail($request->policy_id);
            
            // Generate unique job ID
            $jobId = uniqid('crawl_', true);
            
            // Dispatch crawling job
            CrawlSocialMediaJob::dispatch(
                $jobId,
                $policy->id,
                $request->platforms,
                $request->keywords,
                $request->get('date_from'),
                $request->get('date_to'),
                $request->get('max_posts', 1000)
            );

            // Store job status in cache
            Cache::put("crawl_job_{$jobId}", [
                'status' => 'queued',
                'policy_id' => $policy->id,
                'platforms' => $request->platforms,
                'keywords' => $request->keywords,
                'started_at' => now(),
                'progress' => 0
            ], 3600);

            return response()->json([
                'message' => 'Crawling berhasil dimulai',
                'job_id' => $jobId,
                'policy' => [
                    'id' => $policy->id,
                    'title' => $policy->title
                ],
                'estimated_completion' => now()->addMinutes(15)->toISOString()
            ]);

        } catch (\Exception $e) {
            Log::error("Crawling error: " . $e->getMessage());
            
            return response()->json([
                'error' => 'Gagal memulai crawling',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get crawling job status
     */
    public function crawlStatus($jobId)
    {
        try {
            $status = Cache::get("crawl_job_{$jobId}");
            
            if (!$status) {
                return response()->json([
                    'error' => 'Job tidak ditemukan atau sudah kedaluwarsa'
                ], 404);
            }

            // Get additional statistics if completed
            if ($status['status'] === 'completed') {
                $policy = Policy::with(['socialMediaPosts' => function($query) use ($status) {
                    $query->where('created_at', '>=', $status['started_at']);
                }])->find($status['policy_id']);

                $status['results'] = [
                    'total_posts_crawled' => $policy->socialMediaPosts->count(),
                    'posts_by_platform' => $policy->socialMediaPosts
                        ->groupBy('platform')
                        ->map->count(),
                    'completed_at' => $status['completed_at'] ?? now()
                ];
            }

            return response()->json($status);

        } catch (\Exception $e) {
            Log::error("Error getting crawl status for job {$jobId}: " . $e->getMessage());
            
            return response()->json([
                'error' => 'Gagal mendapatkan status crawling',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Manual crawl for specific platform and keywords
     */
    public function manualCrawl(Request $request)
    {
        $request->validate([
            'platform' => 'required|in:twitter,instagram',
            'keywords' => 'required|array|max:10',
            'keywords.*' => 'required|string|max:100',
            'limit' => 'sometimes|integer|min:1|max:100'
        ]);

        try {
            $limit = $request->get('limit', 20);
            $results = [];

            switch ($request->platform) {
                case 'twitter':
                    $results = $this->crawlerService->crawlTwitter(
                        $request->keywords,
                        $limit
                    );
                    break;
                    
                case 'instagram':
                    $results = $this->crawlerService->crawlInstagram(
                        $request->keywords,
                        $limit
                    );
                    break;
            }

            return response()->json([
                'platform' => $request->platform,
                'keywords' => $request->keywords,
                'results' => $results,
                'total_found' => count($results),
                'crawled_at' => now()
            ]);

        } catch (\Exception $e) {
            Log::error("Manual crawl error: " . $e->getMessage());
            
            return response()->json([
                'error' => 'Gagal melakukan crawling manual',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get crawling statistics
     */
    public function getStatistics()
    {
        try {
            $stats = Cache::remember('crawling_stats', 300, function () {
                return [
                    'total_posts_today' => \App\Models\SocialMediaPost::whereDate('created_at', today())->count(),
                    'total_posts_week' => \App\Models\SocialMediaPost::where('created_at', '>=', now()->subWeek())->count(),
                    'total_posts_month' => \App\Models\SocialMediaPost::where('created_at', '>=', now()->subMonth())->count(),
                    'posts_by_platform' => \App\Models\SocialMediaPost::selectRaw('platform, COUNT(*) as count')
                        ->groupBy('platform')
                        ->pluck('count', 'platform'),
                    'active_crawling_jobs' => $this->getActiveCrawlingJobs(),
                    'last_crawl_time' => \App\Models\SocialMediaPost::latest()->first()?->created_at
                ];
            });

            return response()->json($stats);

        } catch (\Exception $e) {
            Log::error("Error getting crawling statistics: " . $e->getMessage());
            
            return response()->json([
                'error' => 'Gagal mendapatkan statistik crawling',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get active crawling jobs
     */
    protected function getActiveCrawlingJobs()
    {
        $activeJobs = [];
        $pattern = 'crawl_job_*';
        
        // Get all crawl job keys from cache
        $keys = Cache::getRedis()->keys($pattern);
        
        foreach ($keys as $key) {
            $job = Cache::get(str_replace(config('cache.prefix') . ':', '', $key));
            if ($job && in_array($job['status'], ['queued', 'processing'])) {
                $activeJobs[] = $job;
            }
        }
        
        return $activeJobs;
    }

    /**
     * Cancel a crawling job
     */
    public function cancelCrawl($jobId)
    {
        try {
            $status = Cache::get("crawl_job_{$jobId}");
            
            if (!$status) {
                return response()->json([
                    'error' => 'Job tidak ditemukan'
                ], 404);
            }

            if ($status['status'] === 'completed') {
                return response()->json([
                    'error' => 'Job sudah selesai, tidak dapat dibatalkan'
                ], 400);
            }

            // Update status to cancelled
            $status['status'] = 'cancelled';
            $status['cancelled_at'] = now();
            Cache::put("crawl_job_{$jobId}", $status, 3600);

            return response()->json([
                'message' => 'Job berhasil dibatalkan',
                'job_id' => $jobId
            ]);

        } catch (\Exception $e) {
            Log::error("Error cancelling crawl job {$jobId}: " . $e->getMessage());
            
            return response()->json([
                'error' => 'Gagal membatalkan job',
                'message' => $e->getMessage()
            ], 500);
        }
    }
}
