import React, { useState } from 'react';
import Translator from './components/Translator';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Language Bridge
          </h1>
          <p className="text-gray-300 text-lg">
            Translate English text into your favorite language instantly
          </p>
        </header>
        <Translator />
      </div>
    </div>
  );
}

export default App;