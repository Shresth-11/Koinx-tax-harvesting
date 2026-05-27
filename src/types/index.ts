export interface GainData {
  gain: number;
  balance: number;
}

export interface Holding {
  coin: string;
  coinName: string;
  logo: string;
  totalHoldings: number;
  averageBuyPrice: number;
  currentPrice: number;
  stcg: GainData;
  ltcg: GainData;
}

export interface HoldingsApiResponse {
  holdings: Holding[];
}

export interface GainCategory {
  profits: number;
  losses: number;
}

export interface CapitalGains {
  stcg: GainCategory;
  ltcg: GainCategory;
}

export interface CapitalGainsApiResponse {
  capitalGains: CapitalGains;
}

export interface ComputedGains {
  stcgProfits: number;
  stcgLosses: number;
  stcgNet: number;
  ltcgProfits: number;
  ltcgLosses: number;
  ltcgNet: number;
  realisedCapitalGains: number;
}
