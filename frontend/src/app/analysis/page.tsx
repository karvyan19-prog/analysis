import React from 'react';

export default function AnalysisPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-main section-padding">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Analisis Politik
            <span className="block text-gradient">Real-time</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Analisis mendalam terhadap sentimen publik, pola framing, dan bias kognitif 
            dalam diskusi politik Indonesia menggunakan teknologi AI.
          </p>
        </div>

        {/* Analysis Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Text Analysis Tool */}
          <div className="lg:col-span-2 card p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Analisis Teks Politik</h2>
            <div className="space-y-4">
              <div>
                <label className="label">Masukkan teks berita atau postingan politik:</label>
                <textarea
                  placeholder="Paste teks yang ingin dianalisis di sini..."
                  className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                />
              </div>
              
              <div className="flex space-x-4">
                <button className="btn-primary btn">
                  Analisis Sentimen
                </button>
                <button className="btn-secondary btn">
                  Deteksi Bias
                </button>
                <button className="btn-secondary btn">
                  Analisis Framing
                </button>
              </div>
            </div>

            {/* Sample Analysis Results */}
            <div className="mt-8 p-6 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Hasil Analisis (Demo)</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Sentimen Keseluruhan:</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                    Positif (78%)
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Confidence Score:</span>
                  <span className="font-semibold text-gray-900">87%</span>
                </div>
                
                <div>
                  <span className="text-gray-700 block mb-2">Bias Terdeteksi:</span>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">
                      Confirmation Bias
                    </span>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">
                      Framing Effect
                    </span>
                  </div>
                </div>
                
                <div>
                  <span className="text-gray-700 block mb-2">Kata Kunci:</span>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                      pembangunan
                    </span>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                      ekonomi
                    </span>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                      rakyat
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Analysis Panel */}
          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Analisis Cepat</h3>
              <div className="space-y-4">
                <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="font-medium text-gray-900">📊 Trending Topics</div>
                  <div className="text-sm text-gray-600">Topik politik yang sedang populer</div>
                </button>
                
                <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="font-medium text-gray-900">🔥 Viral Posts</div>
                  <div className="text-sm text-gray-600">Postingan politik yang viral</div>
                </button>
                
                <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="font-medium text-gray-900">⚡ Real-time Feed</div>
                  <div className="text-sm text-gray-600">Feed media sosial real-time</div>
                </button>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistik Hari Ini</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Analisis</span>
                  <span className="font-semibold">1,247</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Bias Terdeteksi</span>
                  <span className="font-semibold">23</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Akurasi Rata-rata</span>
                  <span className="font-semibold">87%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Analysis Categories */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Jenis Analisis Tersedia</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card p-6 text-center hover:shadow-medium transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Analisis Sentimen</h3>
              <p className="text-gray-600 text-sm">
                Identifikasi sentimen positif, negatif, atau netral dalam teks politik
              </p>
            </div>

            <div className="card p-6 text-center hover:shadow-medium transition-shadow">
              <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Deteksi Bias</h3>
              <p className="text-gray-600 text-sm">
                Deteksi berbagai jenis bias kognitif dalam komunikasi politik
              </p>
            </div>

            <div className="card p-6 text-center hover:shadow-medium transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Analisis Framing</h3>
              <p className="text-gray-600 text-sm">
                Identifikasi teknik framing dan cara penyajian informasi
              </p>
            </div>

            <div className="card p-6 text-center hover:shadow-medium transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Topic Modeling</h3>
              <p className="text-gray-600 text-sm">
                Ekstraksi topik utama dan pola diskusi dalam teks politik
              </p>
            </div>
          </div>
        </div>

        {/* Recent Analysis */}
        <div className="card p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Analisis Terbaru</h2>
          <div className="space-y-6">
            {[
              {
                source: 'Twitter',
                text: 'Kebijakan ekonomi terbaru menunjukkan komitmen pemerintah untuk kesejahteraan rakyat...',
                sentiment: 'positive',
                confidence: 85,
                biases: ['framing effect'],
                time: '5 menit lalu'
              },
              {
                source: 'Instagram',
                text: 'Semua orang sudah tahu bahwa kebijakan ini akan gagal, seperti kebijakan sebelumnya...',
                sentiment: 'negative',
                confidence: 92,
                biases: ['bandwagon effect', 'availability heuristic'],
                time: '12 menit lalu'
              },
              {
                source: 'Twitter',
                text: 'Data statistik menunjukkan pertumbuhan ekonomi 3.2% pada kuartal ini...',
                sentiment: 'neutral',
                confidence: 78,
                biases: [],
                time: '18 menit lalu'
              }
            ].map((analysis, index) => (
              <div key={index} className="border-l-4 border-blue-500 pl-6 py-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-medium text-blue-600">{analysis.source}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      analysis.sentiment === 'positive' ? 'bg-green-100 text-green-800' :
                      analysis.sentiment === 'negative' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {analysis.sentiment}
                    </span>
                    <span className="text-xs text-gray-500">
                      {analysis.confidence}% confidence
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">{analysis.time}</span>
                </div>
                
                <p className="text-gray-700 mb-3 leading-relaxed">"{analysis.text}"</p>
                
                {analysis.biases.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {analysis.biases.map((bias, bIndex) => (
                      <span key={bIndex} className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">
                        {bias}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="mt-6 text-center">
            <button className="btn-secondary btn">
              Lihat Semua Analisis
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
