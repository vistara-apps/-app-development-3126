import { useState, useCallback } from 'react';
import { useAccount } from 'wagmi';
import { Fortune } from '../types/Fortune';
import { generateFortuneMessage } from '../services/fortuneGenerator';
import { storeFortuneOnchain } from '../services/blockchainService';
import { createFarcasterCast } from '../services/farcasterService';

export function useFortuneService() {
  const { address } = useAccount();
  const [isLoading, setIsLoading] = useState(false);

  const generateFortune = useCallback(async (customPrompt?: string): Promise<Fortune> => {
    if (!address) throw new Error('Wallet not connected');

    setIsLoading(true);
    try {
      const message = await generateFortuneMessage(customPrompt);
      
      const fortune: Fortune = {
        fortune_id: crypto.randomUUID(),
        user_id: address, // Using wallet address as user_id for now
        message,
        timestamp: Date.now(),
        is_personalized: !!customPrompt
      };

      return fortune;
    } finally {
      setIsLoading(false);
    }
  }, [address]);

  const storeFortune = useCallback(async (fortune: Fortune): Promise<void> => {
    try {
      const txHash = await storeFortuneOnchain(fortune);
      fortune.onchain_tx_hash = txHash;
    } catch (error) {
      console.error('Failed to store fortune onchain:', error);
      // In a production app, you might want to handle this gracefully
      // For now, we'll continue without onchain storage
    }
  }, []);

  const shareFortune = useCallback(async (fortune: Fortune): Promise<void> => {
    try {
      await createFarcasterCast(fortune);
    } catch (error) {
      console.error('Failed to share fortune:', error);
      throw error;
    }
  }, []);

  return {
    generateFortune,
    storeFortune,
    shareFortune,
    isLoading
  };
}