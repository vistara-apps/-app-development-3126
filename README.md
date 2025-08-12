# Onchain Fortunes

Your daily dose of blockchain wisdom, shareable with the world.

## Features

- **AI-Generated Fortunes**: Get personalized wisdom powered by AI
- **Onchain Storage**: Fortunes are permanently stored on Base blockchain
- **Farcaster Integration**: Share your fortunes directly to Farcaster
- **Personalization**: Customize your fortune experience (premium feature)
- **Wallet Integration**: Connect with any Web3 wallet via RainbowKit

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: TailwindCSS with custom design system
- **Blockchain**: Base (Ethereum L2)
- **Wallet**: RainbowKit + Wagmi
- **AI**: OpenAI/OpenRouter API
- **Social**: Farcaster Frame integration
- **Payments**: x402 protocol for micro-transactions

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```
   Add your OpenAI API key to enable fortune generation.

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Connect wallet and start generating fortunes!**

## Architecture

### Core Components

- **FortuneCard**: Displays generated fortunes with metadata
- **ActionButtons**: Primary interactions (Generate, Share, Personalize)
- **FortuneInput**: Custom prompt input for personalization

### Services

- **fortuneGenerator**: AI-powered fortune generation
- **blockchainService**: Base blockchain interactions
- **farcasterService**: Social sharing functionality

### Business Model

- Free: Basic fortune generation and sharing
- Premium ($2): Personalization and custom prompts
- Payments handled via x402 protocol

## Development

The app follows a modular architecture with clear separation of concerns:

- `/src/components`: Reusable UI components
- `/src/hooks`: Custom React hooks for business logic
- `/src/services`: External API integrations
- `/src/types`: TypeScript type definitions

## Deployment

Built for deployment as a Base Mini App with Farcaster Frame support.

## License

MIT License