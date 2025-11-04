import React from 'react';

export function FeatureSection() {
  const features = [
    {
      icon: '🤖',
      title: 'Analisis Sentimen Hybrid',
      description: 'Kombinasi machine learning dan lexicon bahasa Indonesia untuk akurasi tinggi dalam menganalisis sentimen publik terhadap kebijakan politik.',
      highlights: ['Real-time processing', 'Akurasi 85%+', 'Multi-platform data']
    },
    {
      icon: '📊',
      title: 'Visualisasi Interaktif',
      description: 'Dashboard dinamis dengan D3.js untuk memahami pola sentimen, framing analysis, dan tren opini publik secara visual dan intuitif.',
      highlights: ['Interactive charts', 'Real-time updates', 'Export capabilities']
    },
    {
      icon: '🧠',
      title: 'Pembelajaran Adaptif',
      description: 'Modul pembelajaran interaktif yang menyesuaikan dengan kemampuan pengguna untuk mengenali bias kognitif dan teknik framing.',
      highlights: ['AI evaluation', 'Personalized content', 'Progress tracking']
    },
    {
      icon: '🔍',
      title: 'Deteksi Bias Otomatis',
      description: 'Sistem cerdas untuk mengidentifikasi berbagai jenis bias dalam berita politik dan memberikan insight mendalam tentang manipulasi informasi.',
      highlights: ['7+ bias types', 'Context analysis', 'Educational feedback']
    },
    {
      icon: '📱',
      title: 'Social Media Monitoring',
      description: 'Pemantauan real-time dari Twitter dan Instagram untuk menganalisis sentimen publik terhadap isu-isu politik terkini.',
      highlights: ['Multi-platform', 'Keyword tracking', 'Trend analysis']
    },
    {
      icon: '🎯',
      title: 'Precision Analytics',
      description: 'Analisis mendalam dengan topic modeling dan framing detection untuk memahami cara penyajian berita mempengaruhi persepsi publik.',
      highlights: ['Topic modeling', 'Framing analysis', 'Pattern recognition']
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Fitur Unggulan Platform
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Teknologi terdepan untuk analisis politik yang objektif dan pembelajaran literasi 
            yang efektif, didukung oleh artificial intelligence dan natural language processing.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group">
              <div className="card p-8 h-full hover:shadow-large transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">{feature.icon}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {feature.description}
                </p>
                
                <div className="space-y-2">
                  {feature.highlights.map((highlight, hIndex) => (
                    <div key={hIndex} className="flex items-center text-sm text-gray-500">
                      <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Technology Showcase */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Dibangun dengan Teknologi Terdepan
            </h3>
            <p className="text-gray-600">
              Stack teknologi modern untuk performa optimal dan pengalaman pengguna terbaik
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
            {[
              { name: 'Next.js', version: '15.1' },
              { name: 'Laravel', version: '12.0' },
              { name: 'Flask', version: '3.0' },
              { name: 'MySQL', version: '8.4' },
              { name: 'Redis', version: '7.2' },
              { name: 'D3.js', version: '7.8' },
              { name: 'Tailwind', version: '4.1' },
              { name: 'Scikit-learn', version: '1.5' }
            ].map((tech, index) => (
              <div key={index} className="text-center">
                <div className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors">
                  <div className="font-semibold text-gray-900 text-sm mb-1">
                    {tech.name}
                  </div>
                  <div className="text-xs text-gray-500">
                    v{tech.version}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
