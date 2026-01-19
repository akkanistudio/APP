import React, { useState, useEffect } from 'react';
import { AppStage, TrollContent } from './types';
import RunawayButton from './components/RunawayButton';
import ImpossibleForm from './components/ImpossibleForm';
import FakeLoader from './components/FakeLoader';
import { generateAnnoyingMessage, generateFakeError } from './services/geminiService';
import { Skull, PartyPopper, AlertOctagon, Undo2 } from 'lucide-react';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>(AppStage.WELCOME);
  const [trollMessage, setTrollMessage] = useState<TrollContent>({ headline: "", subtext: "" });
  const [fakeError, setFakeError] = useState<string>("");
  const [darkMode, setDarkMode] = useState(false);

  // Randomly toggle dark mode to be annoying
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.95) {
        setDarkMode(prev => !prev);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const fetchTrollMessage = async () => {
    const msg = await generateAnnoyingMessage();
    setTrollMessage(msg);
  };

  const handleStart = () => {
    fetchTrollMessage(); // Pre-fetch
    setStage(AppStage.BUTTON_CHASE);
  };

  const handleButtonCaught = () => {
    setStage(AppStage.IMPOSSIBLE_FORM);
  };

  const handleFormSubmit = () => {
    setStage(AppStage.FAKE_LOADING);
  };

  const handleLoadingFinished = async () => {
    const err = await generateFakeError();
    setFakeError(err);
    setStage(AppStage.ERROR_SCREEN);
  };

  const resetApp = () => {
    setStage(AppStage.WELCOME);
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 transition-colors duration-700 ${darkMode ? 'bg-gray-900 text-yellow-300' : 'bg-pink-50 text-gray-900'}`}>
      
      <header className="absolute top-0 w-full p-4 flex justify-between items-center opacity-50 hover:opacity-100 transition-opacity">
        <h1 className="text-xl font-black tracking-tighter">TROLL<span className="text-red-500">UI</span></h1>
        <button className="text-xs underline cursor-wait">Suporte (Offline)</button>
      </header>

      <main className="w-full max-w-4xl mx-auto z-10">
        {/* STAGE: WELCOME */}
        {stage === AppStage.WELCOME && (
          <div className="text-center space-y-8 animate-fade-in">
            <h1 className="text-6xl md:text-8xl font-black mb-4 drop-shadow-md">
              Ganhe <span className="text-green-600">$0,00</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
              Bem-vindo à experiência web mais avançada e intuitiva já criada. 
              Clique no botão abaixo para reivindicar seu prêmio imaginário.
            </p>
            <button
              onClick={handleStart}
              className="bg-red-600 hover:bg-red-700 text-white text-2xl font-bold py-6 px-12 rounded-full shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all duration-200 ring-4 ring-red-300 ring-opacity-50"
            >
              INICIAR JORNADA
            </button>
            <p className="text-xs text-gray-400 mt-4">
              * Ao clicar, você concorda em doar sua sanidade temporariamente.
            </p>
          </div>
        )}

        {/* STAGE: BUTTON CHASE */}
        {stage === AppStage.BUTTON_CHASE && (
          <div className="space-y-6 text-center">
             <h2 className="text-3xl font-bold mb-8">Passo 1: Confirmação Simples</h2>
             {trollMessage.headline && (
               <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-4" role="alert">
                 <p className="font-bold">{trollMessage.headline}</p>
                 <p>{trollMessage.subtext}</p>
               </div>
             )}
             <RunawayButton 
                label="CLIQUE AQUI PARA CONTINUAR" 
                onClick={handleButtonCaught} 
             />
          </div>
        )}

        {/* STAGE: IMPOSSIBLE FORM */}
        {stage === AppStage.IMPOSSIBLE_FORM && (
          <div className="space-y-6">
             <ImpossibleForm onSubmit={handleFormSubmit} />
          </div>
        )}

        {/* STAGE: FAKE LOADING */}
        {stage === AppStage.FAKE_LOADING && (
          <FakeLoader onFinish={handleLoadingFinished} />
        )}

        {/* STAGE: ERROR SCREEN (The "End") */}
        {stage === AppStage.ERROR_SCREEN && (
            <div className="bg-blue-800 text-white p-10 rounded shadow-2xl font-mono max-w-2xl mx-auto shake-element">
                <div className="text-6xl mb-4">:(</div>
                <h2 className="text-3xl font-bold mb-4">Seu PC encontrou um problema</h2>
                <p className="mb-8 text-lg">
                    Infelizmente, você chegou longe demais e quebrou a internet.
                    Estamos coletando algumas informações sobre o seu erro (0% completo).
                </p>
                
                <div className="bg-blue-900 p-4 rounded mb-8 border border-blue-700">
                    <p className="text-sm font-bold">CÓDIGO DE PARADA:</p>
                    <p className="text-xs mt-1">{fakeError}</p>
                </div>

                <div className="flex gap-4 justify-center">
                    <button 
                        onClick={() => window.location.reload()}
                        className="bg-white text-blue-800 px-6 py-2 rounded font-bold hover:bg-gray-200"
                    >
                        Reiniciar Tudo
                    </button>
                    <button 
                         onClick={resetApp}
                         className="border border-white text-white px-6 py-2 rounded font-bold hover:bg-blue-700 flex items-center gap-2"
                    >
                        <Undo2 size={16} /> Tentar Novamente (Por que?)
                    </button>
                </div>
            </div>
        )}
      </main>

      {/* Annoying fake chat popup */}
      <div className="fixed bottom-4 right-4 z-50">
        <div className="bg-white p-4 rounded-t-lg shadow-xl border border-gray-200 w-72">
            <div className="flex items-center gap-2 border-b pb-2 mb-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
                <span className="font-bold text-sm">Assistente (Inútil)</span>
            </div>
            <p className="text-sm text-gray-600">
                Parece que você está com dificuldades. Já tentou desligar e ligar o monitor?
            </p>
        </div>
      </div>

    </div>
  );
};

export default App;