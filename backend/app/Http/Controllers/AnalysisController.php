<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\SentimentService;
use App\Services\MLApiService;
use App\Models\Policy;
use App\Models\SentimentAnalysis;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

class AnalysisController extends Controller
{
    protected $sentimentService;
    protected $mlApiService;

    public function __construct(SentimentService $sentimentService, MLApiService $mlApiService)
    {
        $this->sentimentService = $sentimentService;
        $this->mlApiService = $mlApiService;
    }

    /**
     * Get comprehensive analysis for a policy
     */
    public function getAnalysis($policyId)
    {
        try {
            // Check cache first
            $cacheKey = "analysis_policy_{$policyId}";
            $cachedResult = Cache::remember($cacheKey, 3600, function () use ($policyId) {
                return $this->performAnalysis($policyId);
            });

            return response()->json($cachedResult);
        } catch (\Exception $e) {
            Log::error("Analysis error for policy {$policyId}: " . $e->getMessage());
            
            return response()->json([
                'error' => 'Gagal menganalisis data kebijakan',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Perform hybrid ML-Lexicon analysis
     */
    protected function performAnalysis($policyId)
    {
        $policy = Policy::with(['socialMediaPosts', 'comments'])->findOrFail($policyId);
        
        // Collect all texts for analysis
        $texts = collect();
        $texts = $texts->merge($policy->socialMediaPosts->pluck('content'));
        $texts = $texts->merge($policy->comments->pluck('content'));
        
        if ($texts->isEmpty()) {
            throw new \Exception('Tidak ada data teks untuk dianalisis');
        }

        // Hybrid ML-Lexicon analysis
        $results = $this->sentimentService->analyzePolicy($policyId, $texts->toArray());
        
        // Enhanced framing analysis
        $framingResults = $this->mlApiService->analyzeFraming($texts->toArray());
        
        // Topic modeling
        $topicResults = $this->mlApiService->extractTopics($texts->toArray());

        return [
            'policy' => [
                'id' => $policy->id,
                'title' => $policy->title,
                'description' => $policy->description,
                'created_at' => $policy->created_at
            ],
            'sentiment_distribution' => $results['sentiment'],
            'framing_patterns' => $framingResults['patterns'],
            'topic_model' => $topicResults['topics'],
            'statistics' => [
                'total_posts' => $texts->count(),
                'analysis_date' => now(),
                'confidence_score' => $results['confidence']
            ],
            'visualizations' => [
                'sentiment_timeline' => $this->generateSentimentTimeline($policy),
                'keyword_cloud' => $this->generateKeywordCloud($texts),
                'framing_network' => $framingResults['network']
            ]
        ];
    }

    /**
     * Analyze sentiment for given texts
     */
    public function analyzeSentiment(Request $request)
    {
        $request->validate([
            'texts' => 'required|array',
            'texts.*' => 'required|string|max:5000'
        ]);

        try {
            $results = $this->mlApiService->analyzeSentiment($request->texts);
            
            return response()->json([
                'sentiments' => $results['sentiments'],
                'confidence_scores' => $results['confidence'],
                'processing_time' => $results['processing_time']
            ]);
        } catch (\Exception $e) {
            Log::error("Sentiment analysis error: " . $e->getMessage());
            
            return response()->json([
                'error' => 'Gagal menganalisis sentimen',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Analyze framing patterns
     */
    public function analyzeFraming(Request $request)
    {
        $request->validate([
            'texts' => 'required|array',
            'texts.*' => 'required|string|max:5000'
        ]);

        try {
            $results = $this->mlApiService->analyzeFraming($request->texts);
            
            return response()->json([
                'framing_patterns' => $results['patterns'],
                'dominant_frames' => $results['dominant_frames'],
                'frame_keywords' => $results['keywords']
            ]);
        } catch (\Exception $e) {
            Log::error("Framing analysis error: " . $e->getMessage());
            
            return response()->json([
                'error' => 'Gagal menganalisis framing',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Extract topics from texts
     */
    public function extractTopics(Request $request)
    {
        $request->validate([
            'texts' => 'required|array',
            'texts.*' => 'required|string|max:5000',
            'num_topics' => 'sometimes|integer|min:2|max:20'
        ]);

        try {
            $numTopics = $request->get('num_topics', 5);
            $results = $this->mlApiService->extractTopics($request->texts, $numTopics);
            
            return response()->json([
                'topics' => $results['topics'],
                'topic_distribution' => $results['distribution'],
                'coherence_score' => $results['coherence']
            ]);
        } catch (\Exception $e) {
            Log::error("Topic extraction error: " . $e->getMessage());
            
            return response()->json([
                'error' => 'Gagal mengekstrak topik',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Trigger manual analysis for a policy
     */
    public function triggerAnalysis($policyId)
    {
        try {
            // Clear cache
            Cache::forget("analysis_policy_{$policyId}");
            
            // Dispatch analysis job
            \App\Jobs\AnalyzePolicyJob::dispatch($policyId);
            
            return response()->json([
                'message' => 'Analisis berhasil dipicu',
                'policy_id' => $policyId,
                'status' => 'queued'
            ]);
        } catch (\Exception $e) {
            Log::error("Failed to trigger analysis for policy {$policyId}: " . $e->getMessage());
            
            return response()->json([
                'error' => 'Gagal memicu analisis',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Generate sentiment timeline
     */
    protected function generateSentimentTimeline($policy)
    {
        return $policy->socialMediaPosts()
            ->with('sentimentAnalysis')
            ->get()
            ->groupBy(function ($post) {
                return $post->created_at->format('Y-m-d');
            })
            ->map(function ($posts, $date) {
                $sentiments = $posts->pluck('sentimentAnalysis.sentiment')->filter();
                
                return [
                    'date' => $date,
                    'positive' => $sentiments->where('sentiment', 'positive')->count(),
                    'negative' => $sentiments->where('sentiment', 'negative')->count(),
                    'neutral' => $sentiments->where('sentiment', 'neutral')->count(),
                    'total' => $sentiments->count()
                ];
            })
            ->values();
    }

    /**
     * Generate keyword cloud data
     */
    protected function generateKeywordCloud($texts)
    {
        $allText = $texts->implode(' ');
        $keywords = $this->mlApiService->extractKeywords($allText);
        
        return $keywords->map(function ($keyword, $weight) {
            return [
                'text' => $keyword,
                'weight' => $weight,
                'frequency' => substr_count(strtolower($allText), strtolower($keyword))
            ];
        });
    }
}
