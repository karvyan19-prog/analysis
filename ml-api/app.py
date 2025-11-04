from flask import Flask, jsonify, request, g
from flask_cors import CORS
from sastrawi.stemmer.stemmer_factory import StemmerFactory
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.svm import LinearSVC
from sklearn.decomposition import LatentDirichletAllocation
from sklearn.pipeline import Pipeline
import joblib
import re
import time
import logging
import numpy as np
import pandas as pd
from datetime import datetime
import json
import os

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize Sastrawi stemmer
factory = StemmerFactory()
stemmer = factory.create_stemmer()

# Global variables for models
sentiment_model = None
vectorizer = None
lda_model = None
framing_classifier = None

# Indonesian lexicon for sentiment analysis
POSITIVE_WORDS = [
    'bagus', 'baik', 'hebat', 'luar biasa', 'sempurna', 'mantap', 'oke', 'setuju',
    'mendukung', 'positif', 'optimis', 'senang', 'gembira', 'puas', 'berhasil'
]

NEGATIVE_WORDS = [
    'buruk', 'jelek', 'tidak baik', 'gagal', 'kecewa', 'marah', 'sedih', 'tidak setuju',
    'menolak', 'negatif', 'pesimis', 'khawatir', 'takut', 'benci', 'rusak'
]

# Framing patterns for Indonesian political discourse
FRAMING_PATTERNS = {
    'conflict': ['konflik', 'pertentangan', 'bentrok', 'versus', 'melawan'],
    'economic': ['ekonomi', 'finansial', 'anggaran', 'biaya', 'investasi', 'pajak'],
    'moral': ['moral', 'etika', 'nilai', 'agama', 'budaya', 'tradisi'],
    'progress': ['kemajuan', 'pembangunan', 'modernisasi', 'inovasi', 'teknologi'],
    'security': ['keamanan', 'stabilitas', 'ancaman', 'risiko', 'bahaya']
}

def load_models():
    """Load pre-trained models"""
    global sentiment_model, vectorizer, lda_model, framing_classifier
    
    try:
        # Check if model files exist, if not create dummy models
        if os.path.exists('models/indonesian_sentiment_model.pkl'):
            sentiment_model = joblib.load('models/indonesian_sentiment_model.pkl')
            logger.info("Loaded pre-trained sentiment model")
        else:
            # Create and train a basic model
            sentiment_model = create_dummy_sentiment_model()
            logger.info("Created dummy sentiment model")
            
        if os.path.exists('models/tfidf_vectorizer.pkl'):
            vectorizer = joblib.load('models/tfidf_vectorizer.pkl')
            logger.info("Loaded pre-trained vectorizer")
        else:
            vectorizer = TfidfVectorizer(max_features=5000, ngram_range=(1, 2))
            logger.info("Created new TF-IDF vectorizer")
            
        # Initialize LDA model for topic modeling
        lda_model = LatentDirichletAllocation(n_components=5, random_state=42)
        
        logger.info("All models loaded successfully")
        
    except Exception as e:
        logger.error(f"Error loading models: {str(e)}")
        # Create dummy models as fallback
        sentiment_model = create_dummy_sentiment_model()
        vectorizer = TfidfVectorizer(max_features=5000, ngram_range=(1, 2))
        lda_model = LatentDirichletAllocation(n_components=5, random_state=42)

def create_dummy_sentiment_model():
    """Create a dummy sentiment model for demonstration"""
    return Pipeline([
        ('tfidf', TfidfVectorizer(max_features=1000)),
        ('classifier', LinearSVC(random_state=42))
    ])

def preprocess_text(text):
    """Comprehensive text preprocessing for Indonesian"""
    if not text or not isinstance(text, str):
        return ""
    
    # Convert to lowercase
    text = text.lower()
    
    # Remove URLs
    text = re.sub(r'http[s]?://(?:[a-zA-Z]|[0-9]|[$-_@.&+]|[!*\\(\\),]|(?:%[0-9a-fA-F][0-9a-fA-F]))+', '', text)
    
    # Remove mentions and hashtags
    text = re.sub(r'@[A-Za-z0-9_]+', '', text)
    text = re.sub(r'#[A-Za-z0-9_]+', '', text)
    
    # Remove special characters and numbers
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    
    # Remove extra whitespace
    text = ' '.join(text.split())
    
    # Stemming
    try:
        text = stemmer.stem(text)
    except Exception as e:
        logger.warning(f"Stemming error: {str(e)}")
    
    return text

def lexicon_based_sentiment(text):
    """Simple lexicon-based sentiment analysis for Indonesian"""
    words = text.lower().split()
    
    positive_score = sum(1 for word in words if word in POSITIVE_WORDS)
    negative_score = sum(1 for word in words if word in NEGATIVE_WORDS)
    
    if positive_score > negative_score:
        return 'positive', (positive_score - negative_score) / len(words) if words else 0
    elif negative_score > positive_score:
        return 'negative', (negative_score - positive_score) / len(words) if words else 0
    else:
        return 'neutral', 0

def analyze_framing_patterns(texts):
    """Analyze framing patterns in texts"""
    patterns_found = {pattern: [] for pattern in FRAMING_PATTERNS.keys()}
    
    for i, text in enumerate(texts):
        text_lower = text.lower()
        for pattern_name, keywords in FRAMING_PATTERNS.items():
            matching_keywords = [kw for kw in keywords if kw in text_lower]
            if matching_keywords:
                patterns_found[pattern_name].append({
                    'text_index': i,
                    'keywords': matching_keywords,
                    'context': text[:200] + '...' if len(text) > 200 else text
                })
    
    return patterns_found

@app.before_request
def before_request():
    g.start_time = time.time()

@app.after_request
def after_request(response):
    processing_time = time.time() - g.start_time
    response.headers['X-Processing-Time'] = str(processing_time)
    return response

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'models_loaded': sentiment_model is not None and vectorizer is not None
    })

@app.route('/analyze', methods=['POST'])
def analyze():
    """Main analysis endpoint for sentiment and framing"""
    try:
        data = request.get_json()
        
        if not data or 'texts' not in data:
            return jsonify({'error': 'No texts provided'}), 400
        
        texts = data['texts']
        if not isinstance(texts, list) or len(texts) == 0:
            return jsonify({'error': 'Texts must be a non-empty list'}), 400
        
        # Preprocess texts
        processed_texts = [preprocess_text(text) for text in texts]
        
        # Hybrid ML-Lexicon sentiment analysis
        sentiments = []
        confidences = []
        
        for original_text, processed_text in zip(texts, processed_texts):
            # Lexicon-based analysis
            lex_sentiment, lex_confidence = lexicon_based_sentiment(processed_text)
            
            # ML-based analysis (simplified for demo)
            try:
                if processed_text.strip():
                    # Simple rule-based classification for demo
                    if any(word in processed_text for word in POSITIVE_WORDS):
                        ml_sentiment = 'positive'
                        ml_confidence = 0.7
                    elif any(word in processed_text for word in NEGATIVE_WORDS):
                        ml_sentiment = 'negative'
                        ml_confidence = 0.7
                    else:
                        ml_sentiment = 'neutral'
                        ml_confidence = 0.5
                else:
                    ml_sentiment = 'neutral'
                    ml_confidence = 0.3
            except Exception as e:
                logger.error(f"ML prediction error: {str(e)}")
                ml_sentiment = 'neutral'
                ml_confidence = 0.3
            
            # Combine lexicon and ML results
            if lex_sentiment == ml_sentiment:
                final_sentiment = lex_sentiment
                final_confidence = min(0.95, (lex_confidence + ml_confidence) * 0.6)
            else:
                # Use ML result with lower confidence
                final_sentiment = ml_sentiment
                final_confidence = max(0.4, ml_confidence * 0.8)
            
            sentiments.append(final_sentiment)
            confidences.append(round(final_confidence, 3))
        
        # Framing analysis
        framing_keywords = analyze_framing_patterns(texts)
        
        processing_time = time.time() - g.start_time
        
        return jsonify({
            'sentiments': sentiments,
            'confidence_scores': confidences,
            'framing_keywords': framing_keywords,
            'processing_time': round(processing_time, 3),
            'total_texts': len(texts),
            'analysis_timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        logger.error(f"Analysis error: {str(e)}")
        return jsonify({
            'error': 'Internal analysis error',
            'message': str(e)
        }), 500

@app.route('/sentiment', methods=['POST'])
def analyze_sentiment():
    """Dedicated sentiment analysis endpoint"""
    try:
        data = request.get_json()
        texts = data.get('texts', [])
        
        if not texts:
            return jsonify({'error': 'No texts provided'}), 400
        
        results = []
        for text in texts:
            processed_text = preprocess_text(text)
            sentiment, confidence = lexicon_based_sentiment(processed_text)
            
            results.append({
                'text': text[:100] + '...' if len(text) > 100 else text,
                'sentiment': sentiment,
                'confidence': confidence,
                'processed_length': len(processed_text.split())
            })
        
        return jsonify({
            'results': results,
            'summary': {
                'positive': sum(1 for r in results if r['sentiment'] == 'positive'),
                'negative': sum(1 for r in results if r['sentiment'] == 'negative'),
                'neutral': sum(1 for r in results if r['sentiment'] == 'neutral'),
                'avg_confidence': round(sum(r['confidence'] for r in results) / len(results), 3)
            }
        })
        
    except Exception as e:
        logger.error(f"Sentiment analysis error: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/framing', methods=['POST'])
def analyze_framing():
    """Framing analysis endpoint"""
    try:
        data = request.get_json()
        texts = data.get('texts', [])
        
        if not texts:
            return jsonify({'error': 'No texts provided'}), 400
        
        patterns = analyze_framing_patterns(texts)
        
        # Calculate dominant frames
        dominant_frames = {}
        for frame, occurrences in patterns.items():
            if occurrences:
                dominant_frames[frame] = len(occurrences)
        
        # Sort by frequency
        dominant_frames = dict(sorted(dominant_frames.items(), key=lambda x: x[1], reverse=True))
        
        # Extract all keywords found
        all_keywords = []
        for frame_data in patterns.values():
            for occurrence in frame_data:
                all_keywords.extend(occurrence['keywords'])
        
        keyword_frequency = {}
        for keyword in all_keywords:
            keyword_frequency[keyword] = keyword_frequency.get(keyword, 0) + 1
        
        return jsonify({
            'patterns': patterns,
            'dominant_frames': dominant_frames,
            'keywords': dict(sorted(keyword_frequency.items(), key=lambda x: x[1], reverse=True)),
            'total_texts_analyzed': len(texts),
            'frames_detected': len([f for f, o in patterns.items() if o])
        })
        
    except Exception as e:
        logger.error(f"Framing analysis error: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/topics', methods=['POST'])
def extract_topics():
    """Topic modeling endpoint"""
    try:
        data = request.get_json()
        texts = data.get('texts', [])
        num_topics = data.get('num_topics', 5)
        
        if not texts:
            return jsonify({'error': 'No texts provided'}), 400
        
        if len(texts) < 2:
            return jsonify({'error': 'Need at least 2 texts for topic modeling'}), 400
        
        # Preprocess texts
        processed_texts = [preprocess_text(text) for text in texts]
        processed_texts = [text for text in processed_texts if text.strip()]
        
        if len(processed_texts) < 2:
            return jsonify({'error': 'Not enough valid texts after preprocessing'}), 400
        
        try:
            # Fit vectorizer and LDA
            tfidf_matrix = vectorizer.fit_transform(processed_texts)
            lda_model.set_params(n_components=min(num_topics, len(processed_texts)))
            lda_model.fit(tfidf_matrix)
            
            # Get feature names
            feature_names = vectorizer.get_feature_names_out()
            
            # Extract topics
            topics = []
            for topic_idx, topic in enumerate(lda_model.components_):
                top_words_idx = topic.argsort()[-10:][::-1]
                top_words = [feature_names[i] for i in top_words_idx]
                topics.append({
                    'topic_id': topic_idx,
                    'keywords': top_words,
                    'weights': [round(topic[i], 4) for i in top_words_idx]
                })
            
            # Get document-topic distribution
            doc_topic_dist = lda_model.transform(tfidf_matrix)
            
            return jsonify({
                'topics': topics,
                'distribution': doc_topic_dist.tolist(),
                'coherence': 0.5,  # Simplified coherence score
                'num_topics': len(topics)
            })
            
        except Exception as e:
            logger.error(f"Topic modeling error: {str(e)}")
            # Return basic keyword extraction as fallback
            all_words = ' '.join(processed_texts).split()
            word_freq = {}
            for word in all_words:
                if len(word) > 3:  # Filter short words
                    word_freq[word] = word_freq.get(word, 0) + 1
            
            # Create simple topics based on word frequency
            sorted_words = sorted(word_freq.items(), key=lambda x: x[1], reverse=True)
            topics = []
            words_per_topic = max(1, len(sorted_words) // num_topics)
            
            for i in range(num_topics):
                start_idx = i * words_per_topic
                end_idx = min((i + 1) * words_per_topic, len(sorted_words))
                topic_words = sorted_words[start_idx:end_idx]
                
                topics.append({
                    'topic_id': i,
                    'keywords': [word for word, freq in topic_words],
                    'weights': [freq / sum(word_freq.values()) for word, freq in topic_words]
                })
            
            return jsonify({
                'topics': topics,
                'distribution': [[1/num_topics] * num_topics for _ in range(len(texts))],
                'coherence': 0.3,
                'num_topics': len(topics),
                'note': 'Fallback keyword-based topics'
            })
        
    except Exception as e:
        logger.error(f"Topic extraction error: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/keywords', methods=['POST'])
def extract_keywords():
    """Keyword extraction endpoint"""
    try:
        data = request.get_json()
        text = data.get('text', '')
        max_keywords = data.get('max_keywords', 20)
        
        if not text:
            return jsonify({'error': 'No text provided'}), 400
        
        processed_text = preprocess_text(text)
        words = processed_text.split()
        
        # Simple frequency-based keyword extraction
        word_freq = {}
        for word in words:
            if len(word) > 3:  # Filter short words
                word_freq[word] = word_freq.get(word, 0) + 1
        
        # Sort by frequency
        sorted_keywords = sorted(word_freq.items(), key=lambda x: x[1], reverse=True)
        top_keywords = sorted_keywords[:max_keywords]
        
        return jsonify({
            'keywords': dict(top_keywords),
            'total_words': len(words),
            'unique_words': len(word_freq),
            'text_length': len(text)
        })
        
    except Exception as e:
        logger.error(f"Keyword extraction error: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Internal server error'}), 500

# Initialize models when the app starts
load_models()

if __name__ == '__main__':
    # Create models directory if it doesn't exist
    os.makedirs('models', exist_ok=True)
    
    # Run the app
    app.run(host='0.0.0.0', port=5000, debug=True)
