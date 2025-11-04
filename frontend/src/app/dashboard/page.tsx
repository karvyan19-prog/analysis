'use client';

import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { SentimentChart } from '@/components/SentimentChart';
import { PolicyFramingVisualization } from '@/components/FramingVisualization';
import { StatsCard } from '@/components/StatsCard';
import { LoadingSpinner } from '@/components/LoadingSpinner';

export default function Dashboard() {
  const [selectedPolicy, setSelectedPolicy] = useState('123');
  
  // Fetch dashboard overview data
  const { data: overviewData, error: overviewError } = useQuery({
    queryKey: ['dashboard', 'overview'],
    queryFn: () => fetch(`${process.env.NEXT_PUBLIC_API_URL}/dashboard/overview`).then(res => res.json()),
    refetchInterval: 30000 // Refresh every 30 seconds
  });

  // Fetch sentiment data for selected policy
  const { data: sentimentData, error: sentimentError } = useQuery({
    queryKey: ['analysis', selectedPolicy],
    queryFn: () => fetch(`${process.env.NEXT_PUBLIC_API_URL}/analysis/${selectedPolicy}`).then(res => res.json()),
    enabled: !!selectedPolicy,
    refetchInterval: 60000 // Refresh every minute
  });

  const { data: policiesData } = useQuery({
    queryKey: ['policies'],
    queryFn: () => fetch(`${process.env.NEXT_PUBLIC_API_URL}/policies`).then(res => res.json())
  });

  if (overviewError || sentimentError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Dashboard</h2>
          <p className="text-gray-600">Gagal memuat data dashboard. Silakan coba lagi.</p>
        </div>
      </div>
    );
  }

  if (!overviewData || !sentimentData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-main py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Dashboard Analisis Politik
          </h1>
          <p className="text-gray-600">
            Pantau sentimen publik dan pola framing kebijakan politik secara real-time
          </p>
        </div>

        {/* Policy Selector */}
        <div className="mb-8">
          <label className="label">Pilih Kebijakan untuk Dianalisis</label>
          <select
            value={selectedPolicy}
            onChange={(e) => setSelectedPolicy(e.target.value)}
            className="select max-w-md"
          >
            {policiesData?.policies?.map((policy: any) => (
              <option key={policy.id} value={policy.id}>
                {policy.title}
              </option>
            )) || (
              <option value="123">Loading kebijakan...</option>
            )}
          </select>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Posts"
            value={sentimentData?.statistics?.total_posts || 0}
            icon="📊"
            color="blue"
            trend="+12%"
          />
          <StatsCard
            title="Sentimen Positif"
            value={`${((sentimentData?.sentiment_distribution?.positive || 0) * 100).toFixed(1)}%`}
            icon="😊"
            color="green"
            trend="+5%"
          />
          <StatsCard
            title="Sentimen Negatif"
            value={`${((sentimentData?.sentiment_distribution?.negative || 0) * 100).toFixed(1)}%`}
            icon="😞"
            color="red"
            trend="-3%"
          />
          <StatsCard
            title="Confidence Score"
            value={`${((sentimentData?.statistics?.confidence_score || 0) * 100).toFixed(1)}%`}
            icon="🎯"
            color="purple"
            trend="+8%"
          />
        </div>

        {/* Main Charts Grid */}
        <div className="grid grid-cols-12 gap-6 mb-8">
          {/* Sentiment Distribution Chart */}
          <div className="col-span-12 lg:col-span-8 card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                Distribusi Sentimen
              </h2>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">
                  Last updated: {new Date(sentimentData?.statistics?.analysis_date).toLocaleTimeString('id-ID')}
                </span>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              </div>
            </div>
            <SentimentChart 
              data={sentimentData?.sentiment_distribution || {}} 
              timelineData={sentimentData?.visualizations?.sentiment_timeline || []}
            />
          </div>
          
          {/* Quick Insights */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            {/* Top Keywords */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Kata Kunci Populer
              </h3>
              <div className="space-y-3">
                {sentimentData?.visualizations?.keyword_cloud?.slice(0, 5).map((keyword: any, index: number) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">
                      {keyword.text}
                    </span>
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${(keyword.weight * 100)}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500">
                        {keyword.frequency}
                      </span>
                    </div>
                  </div>
                )) || (
                  <div className="text-sm text-gray-500">Tidak ada data keyword</div>
                )}
              </div>
            </div>

            {/* Policy Info */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Info Kebijakan
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Judul:</span>
                  <p className="text-gray-600 mt-1">
                    {sentimentData?.policy?.title || 'Loading...'}
                  </p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Deskripsi:</span>
                  <p className="text-gray-600 mt-1">
                    {sentimentData?.policy?.description?.substring(0, 100) + '...' || 'Loading...'}
                  </p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Tanggal Analisis:</span>
                  <p className="text-gray-600 mt-1">
                    {new Date(sentimentData?.policy?.created_at).toLocaleDateString('id-ID') || 'Loading...'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Framing Patterns */}
        <div className="card p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Pola Framing Kebijakan
          </h2>
          <PolicyFramingVisualization 
            patterns={sentimentData?.framing_patterns || []}
            networkData={sentimentData?.visualizations?.framing_network || []}
          />
        </div>

        {/* Topic Modeling */}
        <div className="card p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Model Topik Diskusi
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sentimentData?.topic_model?.topics?.map((topic: any, index: number) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">
                  Topik {topic.topic_id + 1}
                </h4>
                <div className="space-y-2">
                  {topic.keywords.slice(0, 5).map((keyword: string, kidx: number) => (
                    <div key={kidx} className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">{keyword}</span>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {(topic.weights[kidx] * 100).toFixed(1)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )) || (
              <div className="col-span-full text-center text-gray-500">
                Tidak ada data topik tersedia
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
