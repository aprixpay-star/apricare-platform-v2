import React from 'react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Bem-vindo à <span className="text-primary-600">ApriCare</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Plataforma de telemedicina especializada em emagrecimento
        </p>
        <button className="bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 px-6 rounded-lg">
          Começar Avaliação Grátis
        </button>
      </div>
    </div>
  );
};

export default App;
