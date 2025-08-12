export interface Fortune {
  fortune_id: string;
  user_id: string;
  message: string;
  timestamp: number;
  onchain_tx_hash?: string;
  is_personalized: boolean;
}

export interface User {
  user_id: string; // Farcaster FID
  wallet_address: string;
}