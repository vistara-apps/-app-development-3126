import { Fortune } from '../types/Fortune';

export async function createFarcasterCast(fortune: Fortune): Promise<void> {
  try {
    // Create frame payload for Farcaster
    const frameData = {
      version: "1.0.0",
      image: `data:image/svg+xml,${encodeURIComponent(generateFortuneImage(fortune.message))}`,
      buttons: [
        {
          label: "Get Your Fortune",
          action: "post",
          target: `${window.location.origin}/api/fortune`
        }
      ],
      post_url: `${window.location.origin}/api/cast`
    };

    // In a real implementation, this would:
    // 1. Connect to Farcaster API
    // 2. Create a cast with the fortune frame
    // 3. Handle the response
    
    console.log('Creating Farcaster cast:', frameData);
    
    // Simulate the cast creation
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // For demo purposes, we'll show the share URL
    const shareText = encodeURIComponent(`"${fortune.message}" - Get your onchain fortune at ${window.location.origin}`);
    const shareUrl = `https://warpcast.com/~/compose?text=${shareText}`;
    
    // Open Warpcast compose in new tab
    window.open(shareUrl, '_blank');
    
    console.log('Fortune shared to Farcaster successfully!');
  } catch (error) {
    console.error('Farcaster sharing error:', error);
    throw new Error('Failed to share fortune to Farcaster');
  }
}

function generateFortuneImage(message: string): string {
  // Generate a simple SVG image for the fortune
  return `
    <svg width="600" height="400" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:hsl(220,15%,10%);stop-opacity:1" />
          <stop offset="100%" style="stop-color:hsl(220,15%,15%);stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#bg)"/>
      <circle cx="100" cy="100" r="20" fill="hsl(170,70%,50%)" opacity="0.3"/>
      <circle cx="500" cy="300" r="30" fill="hsl(220,70%,50%)" opacity="0.2"/>
      <text x="300" y="180" text-anchor="middle" fill="hsl(220,15%,95%)" font-family="Arial, sans-serif" font-size="24" font-weight="bold">
        Onchain Fortune
      </text>
      <foreignObject x="50" y="220" width="500" height="100">
        <div xmlns="http://www.w3.org/1999/xhtml" style="color: hsl(220,15%,95%); font-family: Arial, sans-serif; font-size: 18px; text-align: center; padding: 20px; line-height: 1.4;">
          "${message}"
        </div>
      </foreignObject>
      <text x="300" y="360" text-anchor="middle" fill="hsl(170,70%,50%)" font-family="Arial, sans-serif" font-size="14">
        Get your fortune • Stored onchain • Built on Base
      </text>
    </svg>
  `;
}