import React from 'react';
import { Fortune } from '../types/Fortune';
import { Clock, Hash, Sparkles } from 'lucide-react';

interface FortuneCardProps {
  fortune: Fortune;
  variant?: 'default' | 'shared-cast';
}

export const FortuneCard: React.FC<FortuneCardProps> = ({ 
  fortune, 
  variant = 'default' 
}) => {
  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const cardClasses = variant === 'shared-cast' 
    ? 'card border border-accent/30 bg-gradient-to-br from-accent/5 to-primary/5'
    : 'card';

  return (
    <div className={cardClasses}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-accent" />
        </div>
        
        <div className="flex-1">
          <blockquote className="text-lg leading-relaxed mb-4 italic">
            "{fortune.message}"
          </blockquote>
          
          <div className="flex items-center gap-4 text-sm text-text-secondary">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{formatTimestamp(fortune.timestamp)}</span>
            </div>
            
            {fortune.onchain_tx_hash && (
              <div className="flex items-center gap-1">
                <Hash className="w-4 h-4" />
                <span className="font-mono text-xs">
                  {fortune.onchain_tx_hash.slice(0, 6)}...{fortune.onchain_tx_hash.slice(-4)}
                </span>
              </div>
            )}
            
            {fortune.is_personalized && (
              <span className="px-2 py-1 bg-accent/20 text-accent rounded-sm text-xs">
                Personalized
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};