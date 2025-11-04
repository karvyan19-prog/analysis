import React from 'react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-main section-padding">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Tentang Platform
            <span className="block text-gradient">Edukasi Literasi Politik</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Platform komprehensif untuk meningkatkan literasi politik masyarakat Indonesia 
            melalui teknologi analisis sentimen dan pembelajaran interaktif berbasis AI.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="card p-8">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Misi Kami</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Meningkatkan kualitas diskusi politik di Indonesia dengan menyediakan tools 
              yang membantu masyarakat memahami bias kognitif, teknik framing, dan pola 
              sentimen dalam komunikasi politik.
            </p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span>Memberikan edukasi literasi politik yang accessible untuk semua</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span>Membangun kesadaran kritis terhadap manipulasi informasi</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span>Mendorong partisipasi politik yang lebih informed dan objektif</span>
              </li>
            </ul>
          </div>

          <div className="card p-8">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Visi Kami</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Menjadi platform terdepan dalam edukasi literasi politik di Indonesia, 
              membantu menciptakan masyarakat yang lebih cerdas dan kritis dalam 
              memahami dinamika politik.
            </p>
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4">
              <p className="text-sm text-gray-700 italic">
                "Membangun Indonesia yang lebih demokratis melalui masyarakat 
                yang memiliki literasi politik tinggi dan kemampuan berpikir kritis."
              </p>
            </div>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Teknologi yang Digunakan</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Platform ini dibangun dengan teknologi modern dan teruji untuk memberikan 
              performa optimal dan hasil analisis yang akurat
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Frontend */}
            <div className="text-center">
              <div className="card p-8">
                <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Frontend Modern</h3>
                <p className="text-gray-600 mb-6">
                  Dibangun dengan Next.js 15.1 dan Tailwind CSS untuk user experience yang responsive dan interaktif
                </p>
                <div className="space-y-2 text-sm">
                  <div className="bg-gray-50 rounded px-3 py-2">Next.js 15.1</div>
                  <div className="bg-gray-50 rounded px-3 py-2">React 18.2</div>
                  <div className="bg-gray-50 rounded px-3 py-2">Tailwind CSS 3.4</div>
                  <div className="bg-gray-50 rounded px-3 py-2">D3.js 7.8</div>
                </div>
              </div>
            </div>

            {/* Backend */}
            <div className="text-center">
              <div className="card p-8">
                <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Backend Robust</h3>
                <p className="text-gray-600 mb-6">
                  Laravel 12.0 dengan MySQL dan Redis untuk pengelolaan data yang efisien dan scalable
                </p>
                <div className="space-y-2 text-sm">
                  <div className="bg-gray-50 rounded px-3 py-2">Laravel 12.0</div>
                  <div className="bg-gray-50 rounded px-3 py-2">PHP 8.4</div>
                  <div className="bg-gray-50 rounded px-3 py-2">MySQL 8.4</div>
                  <div className="bg-gray-50 rounded px-3 py-2">Redis 7.2</div>
                </div>
              </div>
            </div>

            {/* ML Engine */}
            <div className="text-center">
              <div className="card p-8">
                <div className="w-20 h-20 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">AI & Machine Learning</h3>
                <p className="text-gray-600 mb-6">
                  Flask 3.0 dengan Scikit-learn dan Sastrawi untuk analisis sentimen bahasa Indonesia yang akurat
                </p>
                <div className="space-y-2 text-sm">
                  <div className="bg-gray-50 rounded px-3 py-2">Flask 3.0</div>
                  <div className="bg-gray-50 rounded px-3 py-2">Scikit-learn 1.5</div>
                  <div className="bg-gray-50 rounded px-3 py-2">Sastrawi 1.0</div>
                  <div className="bg-gray-50 rounded px-3 py-2">NLTK 3.8</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Overview */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Fitur Utama Platform</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Kombinasi teknologi AI dan pembelajaran interaktif untuk pengalaman edukasi yang komprehensif
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">🤖 Analisis Sentimen Hybrid</h3>
              <p className="text-gray-600 mb-4">
                Kombinasi machine learning dan lexicon-based analysis khusus untuk bahasa Indonesia 
                dengan akurasi di atas 87%.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Real-time sentiment analysis dari media sosial</li>
                <li>• Deteksi bias kognitif dan teknik framing</li>
                <li>• Topic modeling dan keyword extraction</li>
              </ul>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">📊 Visualisasi Interaktif</h3>
              <p className="text-gray-600 mb-4">
                Dashboard dinamis dengan D3.js untuk memahami pola sentimen dan framing 
                dalam diskusi politik secara visual.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Interactive charts dan network graphs</li>
                <li>• Real-time data visualization</li>
                <li>• Export dan sharing capabilities</li>
              </ul>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">🧠 Pembelajaran Adaptif</h3>
              <p className="text-gray-600 mb-4">
                Modul pembelajaran interaktif yang menyesuaikan dengan kemampuan pengguna 
                untuk mengenali bias dan teknik manipulasi.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Interactive bias detection exercises</li>
                <li>• Adaptive difficulty levels</li>
                <li>• Progress tracking dan assessment</li>
              </ul>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">🔍 Social Media Monitoring</h3>
              <p className="text-gray-600 mb-4">
                Pemantauan real-time dari Twitter dan Instagram untuk menganalisis 
                sentimen publik terhadap isu politik terkini.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Multi-platform data collection</li>
                <li>• Keyword dan hashtag tracking</li>
                <li>• Trend analysis dan reporting</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact & Contribution */}
        <div className="text-center">
          <div className="card p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Mari Berkontribusi!</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Platform ini adalah open source dan terbuka untuk kontribusi dari komunitas. 
              Mari bersama-sama membangun Indonesia yang lebih cerdas dan kritis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary btn">
                Lihat di GitHub
              </button>
              <button className="btn-secondary btn">
                Hubungi Tim
              </button>
              <button className="btn-secondary btn">
                Dokumentasi API
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
