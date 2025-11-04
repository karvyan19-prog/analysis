import React from 'react';
import { LearningModule } from '@/components/LearningModule';

const biasExamples: Array<{
  id: string;
  title: string;
  text: string;
  biasType: string;
  explanation: string;
  correct: boolean;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}> = [
  {
    id: '1',
    title: 'Confirmation Bias dalam Berita Politik',
    text: 'Menurut survei terbaru, 90% warga mendukung kebijakan ini. Hal ini membuktikan bahwa kebijakan pemerintah sudah tepat sasaran dan tidak perlu diragukan lagi.',
    biasType: 'confirmation bias',
    explanation: 'Teks ini menunjukkan confirmation bias karena hanya menyajikan data yang mendukung kebijakan tanpa memberikan perspektif atau data yang mungkin kontradiktif. Frasa "tidak perlu diragukan lagi" juga menghindari analisis kritis.',
    correct: true,
    difficulty: 'beginner'
  },
  {
    id: '2',
    title: 'Availability Heuristic dalam Laporan',
    text: 'Kejahatan jalanan meningkat drastis! Minggu lalu saja terjadi 3 kasus perampokan di kota. Pemerintah harus bertindak cepat sebelum situasi menjadi tidak terkendali.',
    biasType: 'availability heuristic',
    explanation: 'Ini adalah contoh availability heuristic dimana penulis menggunakan beberapa kejadian yang mudah diingat (3 kasus minggu lalu) untuk membuat generalisasi tentang tren kejahatan secara keseluruhan tanpa data statistik yang komprehensif.',
    correct: true,
    difficulty: 'intermediate'
  },
  {
    id: '3',
    title: 'Framing Effect: Economic vs Security',
    text: 'Program baru ini akan menciptakan lapangan kerja untuk 10,000 orang dan meningkatkan keamanan nasional. Investasi sebesar 50 miliar rupiah ini adalah langkah strategis untuk masa depan.',
    biasType: 'framing effect',
    explanation: 'Teks ini menggunakan framing effect dengan menonjolkan aspek positif (lapangan kerja, keamanan) dan menyajikan biaya sebagai "investasi strategis" bukan sebagai pengeluaran. Frame yang dipilih mempengaruhi persepsi pembaca.',
    correct: true,
    difficulty: 'intermediate'
  },
  {
    id: '4',
    title: 'Bandwagon Effect dalam Politik',
    text: 'Semua kalangan sudah mendukung program ini, dari petani sampai pengusaha. Bahkan negara tetangga juga mulai meniru model yang sama. Sudah saatnya kita bergabung dengan mayoritas yang visioner.',
    biasType: 'bandwagon effect',
    explanation: 'Ini menunjukkan bandwagon effect dimana argumen utama adalah "semua orang melakukannya" alih-alih mengevaluasi merit dari program itu sendiri. Teknik persuasi dengan mengajak "bergabung dengan mayoritas".',
    correct: true,
    difficulty: 'beginner'
  },
  {
    id: '5',
    title: 'Anchoring Bias dalam Statistic',
    text: 'Dibandingkan dengan krisis 1998 yang mencapai tingkat pengangguran 15%, angka 5% saat ini menunjukkan ekonomi dalam kondisi sangat baik dan tidak perlu khawatir.',
    biasType: 'anchoring bias',
    explanation: 'Teks menggunakan anchoring bias dengan menggunakan krisis 1998 (15%) sebagai titik referensi ekstrem untuk membuat angka 5% terlihat sangat baik, padahal mungkin masih di atas rata-rata normal.',
    correct: true,
    difficulty: 'advanced'
  },
  {
    id: '6',
    title: 'False Dilemma dalam Kebijakan',
    text: 'Kita hanya punya dua pilihan: menerima kebijakan ini untuk kemajuan bangsa, atau menolaknya dan membiarkan negara terpuruk dalam keterbelakangan.',
    biasType: 'false dilemma',
    explanation: 'Ini adalah false dilemma (false dichotomy) karena menyajikan situasi seolah-olah hanya ada dua pilihan ekstrem, padahal mungkin ada banyak alternatif dan nuansa di antaranya.',
    correct: true,
    difficulty: 'intermediate'
  }
];

export default function LearningPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-main section-padding">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Pembelajaran Interaktif
            <span className="block text-gradient">Deteksi Bias Kognitif</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Tingkatkan kemampuan berpikir kritis Anda dengan mengenali berbagai jenis bias kognitif 
            dan teknik framing yang sering digunakan dalam komunikasi politik.
          </p>
        </div>

        {/* Learning Modules Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Module Overview */}
          <div className="lg:col-span-1 space-y-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Jenis Bias yang Dipelajari</h3>
              <div className="space-y-3">
                {[
                  { name: 'Confirmation Bias', difficulty: 'Pemula', color: 'green' },
                  { name: 'Availability Heuristic', difficulty: 'Menengah', color: 'yellow' },
                  { name: 'Framing Effect', difficulty: 'Menengah', color: 'yellow' },
                  { name: 'Bandwagon Effect', difficulty: 'Pemula', color: 'green' },
                  { name: 'Anchoring Bias', difficulty: 'Lanjutan', color: 'red' },
                  { name: 'False Dilemma', difficulty: 'Menengah', color: 'yellow' }
                ].map((bias, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">{bias.name}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      bias.color === 'green' ? 'bg-green-100 text-green-800' :
                      bias.color === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {bias.difficulty}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Tips Pembelajaran</h3>
              <div className="space-y-4 text-sm text-gray-600">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p>Baca setiap contoh dengan cermat dan identifikasi pola bias yang digunakan</p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p>Perhatikan kata-kata kunci dan struktur argumen yang menunjukkan bias</p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p>Gunakan penjelasan untuk memahami mengapa teks tersebut bias</p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p>Praktikkan dengan berbagai tingkat kesulitan secara bertahap</p>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Progres Anda</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Modul Selesai</span>
                    <span className="font-medium">0/1</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '0%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Akurasi Rata-rata</span>
                    <span className="font-medium">-</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '0%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Learning Module */}
          <div className="lg:col-span-2">
            <LearningModule
              title="Deteksi Bias Kognitif dalam Berita Politik"
              description="Pelajari cara mengidentifikasi berbagai jenis bias kognitif dan teknik framing yang sering digunakan dalam komunikasi politik melalui contoh-contoh real."
              examples={biasExamples}
            />
          </div>
        </div>

        {/* Additional Learning Resources */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="card p-6 hover:shadow-medium transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Panduan Teori</h3>
            <p className="text-gray-600 mb-4">
              Pelajari dasar-dasar teori bias kognitif dan cara kerjanya dalam konteks politik
            </p>
            <button className="btn-secondary btn-sm">Baca Panduan</button>
          </div>

          <div className="card p-6 hover:shadow-medium transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Quiz Interaktif</h3>
            <p className="text-gray-600 mb-4">
              Uji pemahaman Anda dengan quiz interaktif berbagai tingkat kesulitan
            </p>
            <button className="btn-primary btn-sm">Mulai Quiz</button>
          </div>

          <div className="card p-6 hover:shadow-medium transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Analisis Kasus</h3>
            <p className="text-gray-600 mb-4">
              Analisis kasus-kasus nyata dari berita politik Indonesia terkini
            </p>
            <button className="btn-secondary btn-sm">Lihat Kasus</button>
          </div>
        </div>
      </div>
    </div>
  );
}
