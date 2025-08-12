import React from 'react';
import { Sparkles, Share, Star, Loader2 } from 'lucide-react';

interface ActionButtonsProps {
  onGetFortune: () => void;
  onShare: () => void;
  onPersonalize: () => void;
  isGenerating: boolean;
  hasActiveFortune: boolean;
  isConnected: boolean;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  onGetFortune,
  onShare,
  onPersonalize,
  isGenerating,
  hasActiveFortune,
  isConnected
}) => {
  return (
    <div className="space-y-3">
      {/* Primary Action - Get Fortune */}
      <button
        onClick={onGetFortune}
        disabled={!isConnected || isGenerating}
        className="w-full btn-primary text-lg py-3 flex items-center justify-center gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Generating Fortune...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Get Fortune
          </>
        )}
      </button>

      {/* Secondary Actions */}
      {hasActiveFortune && (
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onShare}
            className="btn-accent flex items-center justify-center gap-2"
          >
            <Share className="w-4 h-4" />
            Share to Farcaster
          </button>
          
          <button
            onClick={onPersonalize}
            className="btn-secondary flex items-center justify-center gap-2"
          >
            <Star className="w-4 h-4" />
            Personalize
          </button>
        </div>
      )}

      {!isConnected && (
        <p className="text-center text-sm text-text-secondary">
          Connect your wallet to start generating fortunes
        </p>
      )}
    </div>
  );
};