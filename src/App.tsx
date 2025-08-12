import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { FortuneCard } from './components/FortuneCard';
import { ActionButtons } from './components/ActionButtons';
import { FortuneInput } from './components/FortuneInput';
import { useFortuneService } from './hooks/useFortuneService';
import { usePaymentContext } from './hooks/usePaymentContext';
import { Fortune } from './types/Fortune';
import { Sparkles, Star } from 'lucide-react';

function App() {
  const { isConnected, address } = useAccount();
  const [currentFortune, setCurrentFortune] = useState<Fortune | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPersonalization, setShowPersonalization] = useState(false);
  const [personalizedPrompt, setPersonalizedPrompt] = useState('');
  const [isPersonalized, setIsPersonalized] = useState(false);
  
  const { generateFortune, storeFortune, shareFortune } = useFortuneService();
  const { createSession } = usePaymentContext();

  // Load user's fortune history on connect
  useEffect(() => {
    if (isConnected && address) {
      // In a real app, we'd fetch the user's latest fortune from blockchain
      console.log('User connected:', address);
    }
  }, [isConnected, address]);

  const handleGetFortune = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setIsGenerating(true);
    try {
      const fortune = await generateFortune(personalizedPrompt || undefined);
      setCurrentFortune(fortune);
      
      // Store on blockchain
      await storeFortune(fortune);
      
      // Show success notification
      console.log('Fortune stored onchain successfully!');
    } catch (error) {
      console.error('Error generating fortune:', error);
      alert('Failed to generate fortune. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleShareFortune = async () => {
    if (!currentFortune) return;
    
    try {
      await shareFortune(currentFortune);
      console.log('Fortune shared to Farcaster successfully!');
    } catch (error) {
      console.error('Error sharing fortune:', error);
      alert('Failed to share fortune. Please try again.');
    }
  };

  const handlePersonalize = async () => {
    try {
      await createSession(); // Payment for personalization
      setIsPersonalized(true);
      setShowPersonalization(false);
      console.log('Personalization complete!');
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-surface p-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-accent" />
            <h1 className="text-xl font-bold">Onchain Fortunes</h1>
          </div>
          <ConnectButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto p-4 space-y-6">
        {/* Tagline */}
        <div className="text-center py-8">
          <h2 className="text-2xl font-semibold mb-2">Your daily dose of blockchain wisdom</h2>
          <p className="text-text-secondary">Shareable with the world</p>
        </div>

        {/* Fortune Display */}
        {currentFortune && (
          <div className="animate-slide-up">
            <FortuneCard fortune={currentFortune} variant="default" />
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-4">
          <ActionButtons
            onGetFortune={handleGetFortune}
            onShare={handleShareFortune}
            onPersonalize={() => setShowPersonalization(true)}
            isGenerating={isGenerating}
            hasActiveFortune={!!currentFortune}
            isConnected={isConnected}
          />
        </div>

        {/* Personalization Section */}
        {showPersonalization && (
          <div className="animate-fade-in">
            <div className="card">
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-5 h-5 text-accent" />
                <h3 className="text-lg font-semibold">Personalize Your Fortune</h3>
              </div>
              <p className="text-text-secondary mb-4">
                Add a custom prompt to influence your future fortunes. This is a premium feature.
              </p>
              <FortuneInput
                value={personalizedPrompt}
                onChange={setPersonalizedPrompt}
                placeholder="Enter your custom prompt or theme (e.g., 'focus on career advice', 'motivational quotes about creativity')"
              />
              <div className="flex gap-2 mt-4">
                <button 
                  onClick={handlePersonalize}
                  className="btn-accent"
                  disabled={!personalizedPrompt.trim()}
                >
                  Activate Personalization ($2)
                </button>
                <button 
                  onClick={() => setShowPersonalization(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Personalization Status */}
        {isPersonalized && (
          <div className="card bg-accent/10 border border-accent/20">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-accent" />
              <span className="text-accent font-medium">Personalization Active</span>
            </div>
            <p className="text-sm text-text-secondary mt-1">
              Your fortunes will be influenced by: "{personalizedPrompt}"
            </p>
          </div>
        )}

        {/* Getting Started */}
        {!isConnected && (
          <div className="card text-center">
            <h3 className="text-lg font-semibold mb-2">Get Started</h3>
            <p className="text-text-secondary mb-4">
              Connect your wallet to generate and store your fortunes onchain
            </p>
            <div className="text-sm text-text-secondary space-y-1">
              <p>✨ AI-generated wisdom</p>
              <p>⛓️ Stored permanently onchain</p>
              <p>🚀 Share to Farcaster</p>
              <p>🎯 Personalization available</p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-surface mt-12 p-4">
        <div className="max-w-2xl mx-auto text-center text-sm text-text-secondary">
          <p>Built on Base • Powered by AI • Shared on Farcaster</p>
        </div>
      </footer>
    </div>
  );
}

export default App;