<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\LearningModule;
use App\Models\UserProgress;
use App\Services\BiasDetectionService;
use App\Services\MLApiService;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

class LearningModuleController extends Controller
{
    protected $biasDetectionService;
    protected $mlApiService;

    public function __construct(BiasDetectionService $biasDetectionService, MLApiService $mlApiService)
    {
        $this->biasDetectionService = $biasDetectionService;
        $this->mlApiService = $mlApiService;
    }

    /**
     * Get all learning modules
     */
    public function index(Request $request)
    {
        try {
            $modules = Cache::remember('learning_modules', 3600, function () {
                return LearningModule::with(['lessons', 'assessments'])
                    ->where('is_active', true)
                    ->orderBy('order')
                    ->get()
                    ->map(function ($module) {
                        return [
                            'id' => $module->id,
                            'title' => $module->title,
                            'description' => $module->description,
                            'type' => $module->type,
                            'difficulty_level' => $module->difficulty_level,
                            'estimated_duration' => $module->estimated_duration,
                            'lessons_count' => $module->lessons->count(),
                            'assessments_count' => $module->assessments->count(),
                            'thumbnail' => $module->thumbnail,
                            'tags' => $module->tags,
                            'learning_objectives' => $module->learning_objectives
                        ];
                    });
            });

            // Filter by type if requested
            if ($request->has('type')) {
                $modules = $modules->where('type', $request->type);
            }

            // Filter by difficulty if requested
            if ($request->has('difficulty')) {
                $modules = $modules->where('difficulty_level', $request->difficulty);
            }

            return response()->json([
                'modules' => $modules->values(),
                'total' => $modules->count(),
                'types' => ['bias_detection', 'echo_chamber', 'source_credibility', 'framing_analysis'],
                'difficulty_levels' => ['beginner', 'intermediate', 'advanced']
            ]);

        } catch (\Exception $e) {
            Log::error("Error fetching learning modules: " . $e->getMessage());
            
            return response()->json([
                'error' => 'Gagal mengambil modul pembelajaran',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get specific learning module with content
     */
    public function show($id, Request $request)
    {
        try {
            $module = LearningModule::with([
                'lessons' => function($query) {
                    $query->orderBy('order');
                },
                'assessments',
                'exercises' => function($query) {
                    $query->orderBy('order');
                }
            ])->findOrFail($id);

            // Get user progress if authenticated
            $userProgress = null;
            if ($request->user()) {
                $userProgress = UserProgress::where('user_id', $request->user()->id)
                    ->where('learning_module_id', $id)
                    ->first();
            }

            return response()->json([
                'module' => [
                    'id' => $module->id,
                    'title' => $module->title,
                    'description' => $module->description,
                    'type' => $module->type,
                    'difficulty_level' => $module->difficulty_level,
                    'estimated_duration' => $module->estimated_duration,
                    'learning_objectives' => $module->learning_objectives,
                    'content' => $module->content,
                    'lessons' => $module->lessons,
                    'exercises' => $module->exercises,
                    'assessments' => $module->assessments
                ],
                'user_progress' => $userProgress ? [
                    'progress_percentage' => $userProgress->progress_percentage,
                    'completed_lessons' => $userProgress->completed_lessons,
                    'last_accessed' => $userProgress->last_accessed_at,
                    'completion_time' => $userProgress->completion_time
                ] : null
            ]);

        } catch (\Exception $e) {
            Log::error("Error fetching learning module {$id}: " . $e->getMessage());
            
            return response()->json([
                'error' => 'Gagal mengambil modul pembelajaran',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Evaluate user's bias detection analysis
     */
    public function evaluateBias(Request $request)
    {
        $request->validate([
            'content' => 'required|string|max:10000',
            'user_analysis' => 'required|array',
            'user_analysis.detected_biases' => 'required|array',
            'user_analysis.confidence_level' => 'required|integer|min:1|max:10',
            'user_analysis.reasoning' => 'required|string|max:2000',
            'module_id' => 'sometimes|exists:learning_modules,id'
        ]);

        try {
            // Get AI analysis of the content
            $aiAnalysis = $this->biasDetectionService->analyzeContent($request->content);
            
            // Get framing analysis
            $framingAnalysis = $this->mlApiService->analyzeFraming([$request->content]);
            
            // Evaluate user's analysis against AI analysis
            $evaluation = $this->evaluateUserAnalysis(
                $request->user_analysis,
                $aiAnalysis,
                $framingAnalysis
            );

            // Store evaluation result if user is authenticated
            if ($request->user() && $request->has('module_id')) {
                $this->storeEvaluationResult(
                    $request->user()->id,
                    $request->module_id,
                    $evaluation
                );
            }

            return response()->json([
                'evaluation' => $evaluation,
                'ai_analysis' => $aiAnalysis,
                'framing_analysis' => $framingAnalysis['patterns'],
                'learning_feedback' => $this->generateLearningFeedback($evaluation),
                'improvement_suggestions' => $this->generateImprovementSuggestions($evaluation)
            ]);

        } catch (\Exception $e) {
            Log::error("Error evaluating bias detection: " . $e->getMessage());
            
            return response()->json([
                'error' => 'Gagal mengevaluasi analisis bias',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Mark a module as completed
     */
    public function markComplete($id, Request $request)
    {
        $request->validate([
            'completion_time' => 'required|integer|min:1',
            'final_score' => 'sometimes|numeric|min:0|max:100'
        ]);

        try {
            if (!$request->user()) {
                return response()->json([
                    'error' => 'Authentication required'
                ], 401);
            }

            $module = LearningModule::findOrFail($id);
            
            $progress = UserProgress::updateOrCreate(
                [
                    'user_id' => $request->user()->id,
                    'learning_module_id' => $id
                ],
                [
                    'progress_percentage' => 100,
                    'completion_time' => $request->completion_time,
                    'final_score' => $request->get('final_score'),
                    'completed_at' => now(),
                    'last_accessed_at' => now()
                ]
            );

            // Generate completion certificate data
            $certificate = $this->generateCompletionCertificate($request->user(), $module, $progress);

            return response()->json([
                'message' => 'Modul berhasil diselesaikan',
                'progress' => $progress,
                'certificate' => $certificate,
                'achievements' => $this->checkAchievements($request->user()->id)
            ]);

        } catch (\Exception $e) {
            Log::error("Error marking module {$id} as complete: " . $e->getMessage());
            
            return response()->json([
                'error' => 'Gagal menandai modul sebagai selesai',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get interactive exercise for bias detection
     */
    public function getBiasExercise(Request $request)
    {
        $request->validate([
            'type' => 'sometimes|in:confirmation_bias,selection_bias,framing_bias,anchoring_bias'
        ]);

        try {
            $exerciseType = $request->get('type', 'confirmation_bias');
            $exercise = $this->biasDetectionService->generateExercise($exerciseType);

            return response()->json([
                'exercise' => $exercise,
                'instructions' => $this->getExerciseInstructions($exerciseType),
                'examples' => $this->getExerciseExamples($exerciseType)
            ]);

        } catch (\Exception $e) {
            Log::error("Error generating bias exercise: " . $e->getMessage());
            
            return response()->json([
                'error' => 'Gagal membuat latihan deteksi bias',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Evaluate user's analysis against AI analysis
     */
    protected function evaluateUserAnalysis($userAnalysis, $aiAnalysis, $framingAnalysis)
    {
        $score = 0;
        $maxScore = 100;
        $feedback = [];

        // Compare detected biases
        $userBiases = collect($userAnalysis['detected_biases']);
        $aiBiases = collect($aiAnalysis['detected_biases']);
        
        // Calculate precision and recall
        $correctBiases = $userBiases->intersect($aiBiases);
        $precision = $userBiases->count() > 0 ? $correctBiases->count() / $userBiases->count() : 0;
        $recall = $aiBiases->count() > 0 ? $correctBiases->count() / $aiBiases->count() : 0;
        
        // Bias detection score (40% of total)
        $biasScore = ($precision + $recall) * 20;
        $score += $biasScore;

        // Confidence calibration (20% of total)
        $confidenceDiff = abs($userAnalysis['confidence_level'] - $aiAnalysis['confidence_level']);
        $confidenceScore = max(0, 20 - ($confidenceDiff * 2));
        $score += $confidenceScore;

        // Reasoning quality (40% of total)
        $reasoningScore = $this->evaluateReasoning(
            $userAnalysis['reasoning'],
            $aiAnalysis,
            $framingAnalysis
        );
        $score += $reasoningScore;

        return [
            'total_score' => round($score, 2),
            'breakdown' => [
                'bias_detection' => round($biasScore, 2),
                'confidence_calibration' => round($confidenceScore, 2),
                'reasoning_quality' => round($reasoningScore, 2)
            ],
            'precision' => round($precision, 3),
            'recall' => round($recall, 3),
            'correct_biases' => $correctBiases->values(),
            'missed_biases' => $aiBiases->diff($userBiases)->values(),
            'false_positives' => $userBiases->diff($aiBiases)->values(),
            'performance_level' => $this->getPerformanceLevel($score)
        ];
    }

    /**
     * Evaluate reasoning quality using NLP
     */
    protected function evaluateReasoning($userReasoning, $aiAnalysis, $framingAnalysis)
    {
        // Basic keyword matching and semantic analysis
        $score = 0;
        
        // Check for key concepts
        $keyConceptsFound = 0;
        $keyConcepts = ['bias', 'framing', 'perspective', 'evidence', 'source', 'context'];
        
        foreach ($keyConcepts as $concept) {
            if (stripos($userReasoning, $concept) !== false) {
                $keyConceptsFound++;
            }
        }
        
        $score += ($keyConceptsFound / count($keyConcepts)) * 20;
        
        // Check reasoning length and structure
        $wordCount = str_word_count($userReasoning);
        if ($wordCount >= 50 && $wordCount <= 300) {
            $score += 10;
        }
        
        // Check for specific framing elements mentioned
        $framingKeywords = collect($framingAnalysis['patterns'])->pluck('keywords')->flatten();
        $framingMentioned = $framingKeywords->filter(function($keyword) use ($userReasoning) {
            return stripos($userReasoning, $keyword) !== false;
        });
        
        $score += min(10, $framingMentioned->count() * 2);
        
        return $score;
    }

    /**
     * Generate learning feedback based on evaluation
     */
    protected function generateLearningFeedback($evaluation)
    {
        $feedback = [];
        
        if ($evaluation['total_score'] >= 80) {
            $feedback[] = "Excellent! Anda menunjukkan pemahaman yang sangat baik tentang deteksi bias.";
        } elseif ($evaluation['total_score'] >= 60) {
            $feedback[] = "Good! Ada beberapa area yang bisa diperbaiki.";
        } else {
            $feedback[] = "Perlu latihan lebih lanjut. Mari fokus pada area-area yang bisa ditingkatkan.";
        }

        if ($evaluation['precision'] < 0.7) {
            $feedback[] = "Cobalah untuk lebih selektif dalam mengidentifikasi bias. Fokus pada indikator yang jelas.";
        }

        if ($evaluation['recall'] < 0.7) {
            $feedback[] = "Ada beberapa bias yang terlewat. Pertimbangkan untuk melihat dari berbagai perspektif.";
        }

        return $feedback;
    }

    /**
     * Generate improvement suggestions
     */
    protected function generateImprovementSuggestions($evaluation)
    {
        $suggestions = [];
        
        if (!empty($evaluation['missed_biases'])) {
            $suggestions[] = [
                'area' => 'Bias Detection',
                'suggestion' => 'Pelajari lebih lanjut tentang: ' . implode(', ', $evaluation['missed_biases']),
                'resources' => ['Modul Bias Kognitif', 'Latihan Identifikasi Bias']
            ];
        }

        if ($evaluation['breakdown']['reasoning_quality'] < 25) {
            $suggestions[] = [
                'area' => 'Reasoning Quality',
                'suggestion' => 'Tingkatkan kualitas analisis dengan menyertakan lebih banyak bukti dan konteks',
                'resources' => ['Modul Analisis Kritis', 'Panduan Argumentasi']
            ];
        }

        return $suggestions;
    }

    /**
     * Get performance level based on score
     */
    protected function getPerformanceLevel($score)
    {
        if ($score >= 90) return 'Expert';
        if ($score >= 80) return 'Advanced';
        if ($score >= 70) return 'Intermediate';
        if ($score >= 60) return 'Beginner';
        return 'Novice';
    }

    /**
     * Store evaluation result
     */
    protected function storeEvaluationResult($userId, $moduleId, $evaluation)
    {
        // Implementation for storing evaluation results
        // This would typically go to a separate evaluations table
    }

    /**
     * Generate completion certificate
     */
    protected function generateCompletionCertificate($user, $module, $progress)
    {
        return [
            'certificate_id' => uniqid('cert_', true),
            'user_name' => $user->name,
            'module_title' => $module->title,
            'completion_date' => $progress->completed_at->format('d F Y'),
            'final_score' => $progress->final_score,
            'completion_time' => $progress->completion_time . ' minutes'
        ];
    }

    /**
     * Check for new achievements
     */
    protected function checkAchievements($userId)
    {
        // Implementation for checking user achievements
        return [];
    }

    /**
     * Get exercise instructions
     */
    protected function getExerciseInstructions($type)
    {
        $instructions = [
            'confirmation_bias' => 'Identifikasi bagaimana teks ini mungkin mengkonfirmasi belief yang sudah ada sebelumnya.',
            'selection_bias' => 'Analisis apakah ada pemilihan informasi yang tidak representatif.',
            'framing_bias' => 'Perhatikan bagaimana informasi disajikan untuk mempengaruhi persepsi.',
            'anchoring_bias' => 'Identifikasi informasi yang mungkin digunakan sebagai anchor untuk judgment.'
        ];

        return $instructions[$type] ?? 'Analisis teks untuk bias yang mungkin ada.';
    }

    /**
     * Get exercise examples
     */
    protected function getExerciseExamples($type)
    {
        // Return relevant examples for each bias type
        return [];
    }
}
