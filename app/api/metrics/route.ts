import { NextResponse } from 'next/server';

export async function GET() {
  const metrics = {
    nfci: -0.21,
    sofr: 4.33,
    fedCustody: 3245.6,
    dxy: 103.2,
    dxyTrend: 'falling' as const,
    ticFlows: 42.1,
  };

  const signal = {
    strength: 'neutral' as const,
    message: 'Monitor NFCI trend and upcoming Treasury auctions for confirmation.',
    conditions: {
      nfciEasing: true,
      auctionDemandStrong: false,
      dxyFalling: true,
    },
    activeCount: 2,
    totalConditions: 3,
  };

  return NextResponse.json({
    metrics,
    signal,
    lastUpdated: new Date().toISOString(),
  });
}
