// components/Translator.jsx
import React, { useState } from 'react';
import axios from 'axios';

const languages = [
  { code: 'es', name: 'Spanish', flag: '🇪🇸' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
  { code: 'de', name: 'German', flag: '🇩🇪' },
  { code: 'it', name: 'Italian', flag: '🇮🇹' },
  { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
  { code: 'ru', name: 'Russian', flag: '🇷🇺' },
  { code: 'zh', name: 'Chinese (Simplified)', flag: '🇨🇳' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', flag: '🇰🇷' },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  { code: 'tr', name: 'Turkish', flag: '🇹🇷' },
  { code: 'nl', name: 'Dutch', flag: '🇳🇱' },
  { code: 'pl', name: 'Polish', flag: '🇵🇱' },
  { code: 'sv', name: 'Swedish', flag: '🇸🇪' },
];

const Translator = () => {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [targetLanguage, setTargetLanguage] = useState('es');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [charCount, setCharCount] = useState(0);

  // IMPORTANT: Replace this with your actual RapidAPI key
  // Get your key from: https://rapidapi.com/justmalhar/api/text-translator2
  const RAPIDAPI_KEY = 'abae8214c8msh7074817a99cff6ap145485jsn21e46db00b54';
  const RAPIDAPI_HOST = 'text-translator2.p.rapidapi.com';

  const handleInputChange = (e) => {
    const text = e.target.value;
    setInputText(text);
    setCharCount(text.length);
    // Clear previous translation when input changes
    if (translatedText) setTranslatedText('');
    if (error) setError('');
  };

  const translateText = async () => {
    if (!inputText.trim()) {
      setError('Please enter some text to translate');
      return;
    }

    if (inputText.length > 500) {
      setError('Text exceeds 500 characters limit');
      return;
    }

    setIsLoading(true);
    setError('');
    setTranslatedText('');

    const encodedParams = new URLSearchParams();
    encodedParams.set('source_language', 'en');
    encodedParams.set('target_language', targetLanguage);
    encodedParams.set('text', inputText);

    const options = {
      method: 'POST',
      url: 'https://text-translator2.p.rapidapi.com/translate',
      headers: {
        'content-type': 'application/x-www-form-urlencoded',
        'X-RapidAPI-Key': RAPIDAPI_KEY,
        'X-RapidAPI-Host': RAPIDAPI_HOST,
      },
      data: encodedParams,
    };

    try {
      const response = await axios.request(options);
      
      if (response.data && response.data.status === 'success') {
        setTranslatedText(response.data.data.translatedText);
      } else {
        setError('Translation failed. Please try again.');
      }
    } catch (err) {
      console.error('Translation error:', err);
      if (err.response?.status === 403) {
        setError('API key invalid or expired. Please check your RapidAPI key.');
      } else if (err.response?.status === 429) {
        setError('Too many requests. Please wait a moment and try again.');
      } else {
        setError('Failed to translate. Please check your internet connection and try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const swapText = () => {
    if (translatedText) {
      setInputText(translatedText);
      setTranslatedText('');
      setCharCount(translatedText.length);
    }
  };

  const copyToClipboard = () => {
    if (translatedText) {
      navigator.clipboard.writeText(translatedText);
      // Show temporary notification
      const notification = document.createElement('div');
      notification.textContent = 'Copied!';
      notification.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in';
      document.body.appendChild(notification);
      setTimeout(() => notification.remove(), 2000);
    }
  };

  const selectedLanguage = languages.find(lang => lang.code === targetLanguage);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 md:p-8 border border-white/20">
        
        {/* Language Selector */}
        <div className="mb-8">
          <label className="block text-gray-200 text-sm font-medium mb-3">
            Select your favorite language
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setTargetLanguage(lang.code)}
                className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                  targetLanguage === lang.code
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg scale-105'
                    : 'bg-white/10 text-gray-200 hover:bg-white/20'
                }`}
              >
                <span>{lang.flag}</span>
                <span className="text-sm">{lang.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Input Section */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <label className="text-gray-200 text-sm font-medium">
              English Text
            </label>
            <span className={`text-xs ${charCount > 500 ? 'text-red-400' : 'text-gray-400'}`}>
              {charCount}/500 characters
            </span>
          </div>
          <textarea
            value={inputText}
            onChange={handleInputChange}
            placeholder="Type or paste English text here..."
            className="w-full h-40 p-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 resize-none"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 mb-6">
          <button
            onClick={translateText}
            disabled={isLoading || !inputText.trim()}
            className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold py-3 px-6 rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Translating...
              </span>
            ) : (
              `Translate to ${selectedLanguage?.name} ${selectedLanguage?.flag}`
            )}
          </button>
          
          {translatedText && (
            <>
              <button
                onClick={swapText}
                className="px-4 py-3 bg-white/10 text-gray-200 rounded-xl hover:bg-white/20 transition-all duration-200"
                title="Swap text"
              >
                🔄 Swap
              </button>
              <button
                onClick={copyToClipboard}
                className="px-4 py-3 bg-white/10 text-gray-200 rounded-xl hover:bg-white/20 transition-all duration-200"
                title="Copy to clipboard"
              >
                📋 Copy
              </button>
            </>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-400 rounded-xl">
            <p className="text-red-300 text-sm">{error}</p>
          </div>
        )}

        {/* Output Section */}
        {translatedText && (
          <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-2">
              <label className="text-gray-200 text-sm font-medium">
                Translation ({selectedLanguage?.name} {selectedLanguage?.flag})
              </label>
            </div>
            <div className="w-full min-h-[160px] p-4 bg-gradient-to-br from-purple-900/30 to-blue-900/30 border border-purple-400/30 rounded-xl text-white">
              <p className="leading-relaxed">{translatedText}</p>
            </div>
          </div>
        )}

        {/* Info Note */}
        <div className="mt-6 pt-4 border-t border-white/10">
          <p className="text-xs text-gray-400 text-center">
            Powered by Text Translator API on RapidAPI • Supports 15+ languages
          </p>
        </div>
      </div>
    </div>
  );
};

export default Translator;