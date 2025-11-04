import React from 'react';

export function StatsSection() {
  const stats = [
    {
      number: '25,000+',
      label: 'Analisis Sentimen Harian',
      description: 'Tweet dan post media sosial dianalisis setiap hari untuk memberikan insight real-time'
    },
    {
      number: '87%',
      label: 'Akurasi Deteksi Bias',
      description: 'Tingkat akurasi dalam mendeteksi berbagai jenis bias kognitif dan framing'
    },
    {
      number: '12',
      label: 'Jenis Bias Terdeteksi',
      description: 'Confirmation bias, availability heuristic, framing effect, dan 9 bias lainnya'
    },
    {
      number: '500+',
      label: 'Pengguna Aktif',
      description: 'Mahasiswa, peneliti, dan masyarakat yang aktif menggunakan platform'
    },
    {
      number: '95%',
      label: 'Kepuasan Pengguna',
      description: 'Rating kepuasan berdasarkan survei bulanan pengguna platform'
    },
    {
      number: '24/7',
      label: 'Monitoring Real-time',
      description: 'Pemantauan kontinyu terhadap perkembangan sentimen publik'
    }
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-main">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Platform Terpercaya untuk Literasi Politik
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Data dan statistik yang menunjukkan efektivitas platform dalam meningkatkan 
            pemahaman politik dan kemampuan analisis kritis pengguna.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="group">
              <div className="card p-8 text-center h-full hover:shadow-large transition-all duration-300 transform hover:-translate-y-1">
                <div className="mb-6">
                  <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {stat.label}
                  </h3>
                </div>
                
                <p className="text-gray-600 leading-relaxed">
                  {stat.description}
                </p>
                
                <div className="mt-6">
                  <div className="w-full bg-gray-200 rounded-full h-1">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-600 h-1 rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: `${75 + (index * 5)}%`,
                        animationDelay: `${index * 200}ms`
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Badges */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Pengakuan dan Validasi
            </h3>
            <p className="text-gray-600">
              Platform ini telah divalidasi dan diakui oleh berbagai institusi
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                title: 'Validasi Akademis',
                subtitle: 'Penelitian Universitas',
                icon: '🎓'
              },
              {
                title: 'Open Source',
                subtitle: 'Transparent & Auditable',
                icon: '🔓'
              },
              {
                title: 'GDPR Compliant',
                subtitle: 'Data Privacy First',
                icon: '🛡️'
              },
              {
                title: 'Indonesian NLP',
                subtitle: 'Bahasa Indonesia Ready',
                icon: '🇮🇩'
              }
            ].map((badge, index) => (
              <div key={index} className="text-center">
                <div className="bg-white rounded-xl p-6 shadow-soft hover:shadow-medium transition-shadow">
                  <div className="text-3xl mb-3">{badge.icon}</div>
                  <h4 className="font-semibold text-gray-900 mb-1">{badge.title}</h4>
                  <p className="text-sm text-gray-600">{badge.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
