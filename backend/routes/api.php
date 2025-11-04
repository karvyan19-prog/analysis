<?php

use App\Http\Controllers\{
    AnalysisController,
    SocialMediaController,
    LearningModuleController,
    PolicyController,
    DashboardController
};
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Public routes (with rate limiting)
Route::middleware(['throttle:api'])->group(function () {
    // Dashboard data
    Route::get('/dashboard/overview', [DashboardController::class, 'overview']);
    Route::get('/dashboard/sentiment/{policy_id}', [DashboardController::class, 'sentimentData']);
    
    // Policy analysis
    Route::get('/policies', [PolicyController::class, 'index']);
    Route::get('/policies/{id}', [PolicyController::class, 'show']);
    Route::get('/analysis/{policy_id}', [AnalysisController::class, 'getAnalysis']);
    
    // Learning modules
    Route::get('/modules', [LearningModuleController::class, 'index']);
    Route::get('/modules/{id}', [LearningModuleController::class, 'show']);
    Route::post('/evaluate-bias', [LearningModuleController::class, 'evaluateBias']);
    Route::post('/modules/{id}/complete', [LearningModuleController::class, 'markComplete']);
});

// Protected routes (admin only)
Route::middleware(['auth:sanctum', 'admin'])->group(function () {
    // Data crawling & analysis
    Route::post('/crawl', [SocialMediaController::class, 'crawlData']);
    Route::get('/crawl/status/{job_id}', [SocialMediaController::class, 'crawlStatus']);
    
    // Policy management
    Route::post('/policies', [PolicyController::class, 'store']);
    Route::put('/policies/{id}', [PolicyController::class, 'update']);
    Route::delete('/policies/{id}', [PolicyController::class, 'destroy']);
    
    // Manual analysis trigger
    Route::post('/analysis/trigger/{policy_id}', [AnalysisController::class, 'triggerAnalysis']);
    
    // System monitoring
    Route::get('/system/health', [DashboardController::class, 'systemHealth']);
    Route::get('/system/metrics', [DashboardController::class, 'systemMetrics']);
});

// ML Integration routes
Route::prefix('ml')->middleware(['throttle:ml-api'])->group(function () {
    Route::post('/sentiment', [AnalysisController::class, 'analyzeSentiment']);
    Route::post('/framing', [AnalysisController::class, 'analyzeFraming']);
    Route::post('/topics', [AnalysisController::class, 'extractTopics']);
});
