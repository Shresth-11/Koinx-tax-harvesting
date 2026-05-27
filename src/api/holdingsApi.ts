import { HoldingsApiResponse } from '../types';

const mockHoldingsData: HoldingsApiResponse = {
  holdings: [
    {
      coin: 'BTC',
      coinName: 'Bitcoin',
      logo: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
      totalHoldings: 1.245,
      averageBuyPrice: 35000,
      currentPrice: 104250,
      stcg: { gain: 86141.25, balance: 1.245 },
      ltcg: { gain: 0, balance: 0 },
    },
    {
      coin: 'ETH',
      coinName: 'Ethereum',
      logo: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
      totalHoldings: 12.5,
      averageBuyPrice: 2800,
      currentPrice: 3910,
      stcg: { gain: 13875, balance: 12.5 },
      ltcg: { gain: -4200, balance: 3.0 },
    },
    {
      coin: 'WBTC',
      coinName: 'Wrapped Bitcoin',
      logo: 'https://assets.coingecko.com/coins/images/7598/large/wrapped_bitcoin_wbtc.png',
      totalHoldings: 2218.81,
      averageBuyPrice: 82940.1,
      currentPrice: 104390,
      stcg: { gain: 25310000, balance: 2218.81 },
      ltcg: { gain: 0, balance: 0 },
    },
    {
      coin: 'SOL',
      coinName: 'Solana',
      logo: 'https://assets.coingecko.com/coins/images/4128/large/solana.png',
      totalHoldings: 85,
      averageBuyPrice: 95,
      currentPrice: 142,
      stcg: { gain: 0, balance: 0 },
      ltcg: { gain: 3995, balance: 85 },
    },
    {
      coin: 'BNB',
      coinName: 'BNB',
      logo: 'https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png',
      totalHoldings: 30,
      averageBuyPrice: 420,
      currentPrice: 596,
      stcg: { gain: 5280, balance: 30 },
      ltcg: { gain: -1200, balance: 10 },
    },
    {
      coin: 'MATIC',
      coinName: 'Polygon',
      logo: 'https://assets.coingecko.com/coins/images/4713/large/matic-token-icon.png',
      totalHoldings: 5000,
      averageBuyPrice: 1.2,
      currentPrice: 0.65,
      stcg: { gain: -2750, balance: 5000 },
      ltcg: { gain: 0, balance: 0 },
    },
    {
      coin: 'ADA',
      coinName: 'Cardano',
      logo: 'https://assets.coingecko.com/coins/images/975/large/cardano.png',
      totalHoldings: 3200,
      averageBuyPrice: 0.85,
      currentPrice: 0.44,
      stcg: { gain: -1312, balance: 3200 },
      ltcg: { gain: 0, balance: 0 },
    },
    {
      coin: 'DOT',
      coinName: 'Polkadot',
      logo: 'https://assets.coingecko.com/coins/images/12171/large/polkadot.png',
      totalHoldings: 200,
      averageBuyPrice: 18,
      currentPrice: 7.5,
      stcg: { gain: 0, balance: 0 },
      ltcg: { gain: -2100, balance: 200 },
    },
  ],
};

export const fetchHoldings = (): Promise<HoldingsApiResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockHoldingsData), 600);
  });
};
