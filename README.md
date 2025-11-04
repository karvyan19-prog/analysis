# Platform Edukasi Literasi Politik

Platform pembelajaran interaktif untuk meningkatkan literasi politik melalui analisis sentimen otomatis, deteksi bias, dan visualisasi data yang didukung machine learning.

## 🚀 Fitur Utama

### 1. Analisis Sentimen Otomatis
- **Hybrid ML-Lexicon Analysis**: Kombinasi model machine learning dengan lexicon berbahasa Indonesia
- **Real-time Processing**: Analisis sentimen dari Twitter dan Instagram secara real-time
- **Multi-Platform Crawling**: Otomatis mengumpulkan data dari berbagai platform media sosial
- **Confidence Scoring**: Skor kepercayaan untuk setiap prediksi sentimen

### 2. Dashboard Visualisasi Interaktif
- **Sentiment Distribution**: Grafik distribusi sentimen dengan breakdown temporal
- **Framing Analysis**: Visualisasi pola framing kebijakan politik
- **Topic Modeling**: Ekstraksi dan visualisasi topik utama diskusi
- **Keyword Cloud**: Word cloud interaktif dengan bobot kata kunci
- **Real-time Updates**: Dashboard yang update otomatis setiap 30 detik

### 3. Modul Pembelajaran Interaktif
- **Bias Detection Training**: Latihan mendeteksi bias kognitif dalam berita
- **Echo Chamber Awareness**: Simulasi untuk memahami echo chamber
- **Source Credibility**: Evaluasi kredibilitas sumber informasi
- **Framing Analysis**: Pembelajaran mengidentifikasi teknik framing
- **Interactive Exercises**: Latihan interaktif dengan feedback AI

### 4. Machine Learning Engine
- **Indonesian NLP**: Model khusus untuk bahasa Indonesia
- **Sastrawi Integration**: Stemming dan preprocessing teks Indonesia
- **Real-time Classification**: Klasifikasi sentimen dan framing real-time
- **Model Accuracy**: Akurasi tinggi dengan continuous learning

## 🏗️ Arsitektur Sistem

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   ML Service    │
│   Next.js 15    │◄──►│   Laravel 12    │◄──►│   Flask 3.0     │
│   Tailwind CSS  │    │   MySQL 8.4     │    │   Scikit-learn  │
│   D3.js         │    │   Redis 7.2     │    │   Sastrawi      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Visualisasi   │    │   API Gateway   │    │   ML Models     │
│   - Chart.js    │    │   - Rate Limit  │    │   - SVM         │
│   - D3.js       │    │   - Auth        │    │   - LDA         │
│   - Recharts    │    │   - Cache       │    │   - TF-IDF      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15.1 (App Router)
- **Styling**: Tailwind CSS 4.1.3
- **Visualization**: D3.js 7.8.5, Recharts 2.8.0
- **State Management**: Zustand 4.4.1
- **HTTP Client**: Axios 1.7.2
- **Data Fetching**: SWR 2.2.4

### Backend
- **Framework**: Laravel 12.0 (PHP 8.4.8)
- **Database**: MySQL 8.4
- **Cache/Queue**: Redis 7.2
- **Authentication**: Laravel Sanctum 4.0
- **Monitoring**: Laravel Horizon 5.0

### Machine Learning
- **Framework**: Flask 3.0.3
- **ML Library**: Scikit-learn 1.5.0
- **NLP**: Sastrawi 1.0.1, IndoNLP 0.4.2
- **Data Processing**: NumPy 1.24.3, Pandas 2.0.3

## 📋 Prerequisites

- **Node.js** >= 18.17.0
- **PHP** >= 8.4.0
- **Python** >= 3.12.0
- **MySQL** >= 8.4.0
- **Redis** >= 7.2.0
- **Composer** >= 2.6.0

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone https://github.com/username/platform-edukasi-literasi-politik.git
cd platform-edukasi-literasi-politik
```

### 2. Setup Backend (Laravel)
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve --port=8000
```

### 3. Setup ML Service (Flask)
```bash
cd ml-api
pip install -r requirements.txt
python app.py
```

### 4. Setup Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```

## 🔧 Environment Configuration

### Backend (.env)
```env
APP_NAME="Platform Edukasi Literasi Politik"
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_DATABASE=literasi_politik

REDIS_HOST=127.0.0.1
REDIS_PORT=6379

ML_API_URL=http://localhost:5000
TWITTER_BEARER_TOKEN=your_twitter_token
INSTAGRAM_ACCESS_TOKEN=your_instagram_token
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_ML_API_URL=http://localhost:5000
```

## 📚 API Documentation

### Authentication Endpoints
```http
POST /api/login
POST /api/register
POST /api/logout
GET  /api/user
```

### Analysis Endpoints
```http
GET  /api/analysis/{policy_id}
POST /api/crawl
GET  /api/policies
POST /api/ml/sentiment
POST /api/ml/framing
POST /api/ml/topics
```

### Learning Module Endpoints
```http
GET  /api/modules
GET  /api/modules/{id}
POST /api/evaluate-bias
POST /api/modules/{id}/complete
```

## 🎯 Machine Learning Workflow

### 1. Data Collection
```python
# Crawl social media data
crawler = SocialMediaCrawler()
posts = crawler.crawl_twitter(keywords=['kebijakan', 'politik'])
```

### 2. Text Preprocessing
```python
# Indonesian text preprocessing
stemmer = StemmerFactory().create_stemmer()
processed_text = stemmer.stem(raw_text)
```

### 3. Sentiment Analysis
```python
# Hybrid approach
lexicon_sentiment = lexicon_analyzer.analyze(text)
ml_sentiment = svm_model.predict(vectorizer.transform([text]))
final_sentiment = combine_results(lexicon_sentiment, ml_sentiment)
```

### 4. Framing Detection
```python
# Pattern matching + ML
framing_patterns = detect_framing_patterns(text)
ml_framing = framing_classifier.predict(text)
```

## 📊 Database Schema

### Core Tables
- `policies` - Kebijakan politik yang dianalisis
- `social_media_posts` - Data crawling media sosial
- `sentiment_analysis` - Hasil analisis sentimen
- `learning_modules` - Modul pembelajaran
- `user_progress` - Progress pembelajaran user

### Analytics Tables
- `framing_analysis` - Hasil analisis framing
- `topic_models` - Model topik yang diekstrak
- `keyword_frequency` - Frekuensi kata kunci
- `bias_evaluations` - Evaluasi deteksi bias user

## 🎨 UI/UX Features

### Dashboard Interaktif
- **Real-time Charts**: Update otomatis setiap 30 detik
- **Responsive Design**: Optimal di semua device
- **Dark/Light Theme**: Tema yang dapat disesuaikan
- **Export Data**: Export hasil analisis ke PDF/Excel

### Learning Interface
- **Interactive Exercises**: Latihan hands-on dengan feedback
- **Progress Tracking**: Tracking kemajuan pembelajaran
- **Achievement System**: Sistem badge dan achievement
- **Collaborative Learning**: Diskusi dan peer review

## 🔒 Security Features

- **API Rate Limiting**: 60 requests per minute
- **CSRF Protection**: Laravel Sanctum authentication
- **Data Anonymization**: Anonimisasi data pengguna
- **Input Validation**: Validasi ketat semua input
- **SQL Injection Prevention**: Prepared statements
- **XSS Protection**: Content Security Policy

## 📈 Performance Optimization

### Backend Optimization
- **Redis Caching**: Cache hasil analisis 1 jam
- **Database Indexing**: Index optimal untuk query cepat
- **Queue Jobs**: Background processing untuk crawling
- **Lazy Loading**: Lazy loading untuk data besar

### Frontend Optimization
- **Code Splitting**: Automatic code splitting Next.js
- **Image Optimization**: Next.js image optimization
- **Bundle Analysis**: Webpack bundle analyzer
- **Service Worker**: Caching untuk offline support

### ML Optimization
- **Model Caching**: Cache model di memory
- **Batch Processing**: Batch prediction untuk efisiensi
- **Async Processing**: Asynchronous API calls
- **Model Compression**: Compressed model deployment

## 🚀 Deployment

### Docker Deployment
```bash
# Build dan run semua services
docker-compose up -d

# Scale ML service
docker-compose up -d --scale ml-api=3
```

### Manual Deployment
```bash
# Production setup
npm run build          # Frontend
composer install --no-dev  # Backend
python -m flask run --host=0.0.0.0  # ML API
```

## 🧪 Testing

### Backend Testing
```bash
php artisan test
php artisan test --coverage
```

### Frontend Testing
```bash
npm run test
npm run test:e2e
npm run test:coverage
```

### ML Testing
```bash
python -m pytest tests/
python -m pytest --cov=app tests/
```

## 📝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Lead Developer**: [Your Name]
- **ML Engineer**: [ML Engineer Name]
- **UI/UX Designer**: [Designer Name]
- **Data Scientist**: [Data Scientist Name]

## 🙏 Acknowledgments

- **Sastrawi**: Indonesian stemmer library
- **IndoNLP**: Indonesian NLP toolkit
- **Laravel**: PHP framework
- **Next.js**: React framework
- **D3.js**: Data visualization library

## 📞 Support

- **Email**: support@literasi-politik.com
- **Documentation**: https://docs.literasi-politik.com
- **Issues**: https://github.com/username/platform-edukasi-literasi-politik/issues
- **Discord**: https://discord.gg/literasi-politik

---

**Platform Edukasi Literasi Politik** - Membangun Indonesia yang lebih cerdas melalui literasi politik yang tinggi. 🇮🇩
