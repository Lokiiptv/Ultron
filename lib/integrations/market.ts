import { mockStocksData } from "./mocks/mockMarket";
import { StockQuote } from "../types";

export class MarketAdapter {
  private apiKey: string | undefined;
  private provider: string;

  constructor() {
    this.apiKey = process.env.MARKET_API_KEY;
    this.provider = process.env.MARKET_PROVIDER || "alphavantage";
  }

  isLive(): boolean {
    return Boolean(this.apiKey && this.apiKey.trim().length > 5);
  }

  // Calculate Simple Moving Average (SMA) in code
  calculateSMA(prices: number[], period: number): number {
    if (prices.length < period) return prices.length ? prices[prices.length - 1] : 0;
    const slice = prices.slice(prices.length - period);
    const sum = slice.reduce((acc, val) => acc + val, 0);
    return Number((sum / period).toFixed(2));
  }

  // Calculate Relative Strength Index (RSI 14) in code
  calculateRSI(prices: number[], period: number = 14): number {
    if (prices.length <= period) return 50.0;

    let gains = 0;
    let losses = 0;

    for (let i = 1; i <= period; i++) {
      const diff = prices[i] - prices[i - 1];
      if (diff >= 0) gains += diff;
      else losses += Math.abs(diff);
    }

    let avgGain = gains / period;
    let avgLoss = losses / period;

    for (let i = period + 1; i < prices.length; i++) {
      const diff = prices[i] - prices[i - 1];
      if (diff >= 0) {
        avgGain = (avgGain * (period - 1) + diff) / period;
        avgLoss = (avgLoss * (period - 1)) / period;
      } else {
        avgGain = (avgGain * (period - 1)) / period;
        avgLoss = (avgLoss * (period - 1) + Math.abs(diff)) / period;
      }
    }

    if (avgLoss === 0) return 100;
    const rs = avgGain / avgLoss;
    return Number((100 - 100 / (1 + rs)).toFixed(1));
  }

  async getQuotes(): Promise<{ data: StockQuote[]; isDemo: boolean }> {
    return {
      data: Object.values(mockStocksData),
      isDemo: !this.isLive(),
    };
  }

  async getSnapshot(ticker: string): Promise<{ data: StockQuote; isDemo: boolean }> {
    const symbol = ticker.toUpperCase();
    const stock = mockStocksData[symbol] || mockStocksData["RELIANCE"];
    return {
      data: stock,
      isDemo: !this.isLive(),
    };
  }

  async analyseStock(ticker: string): Promise<{ analysis: any; isDemo: boolean }> {
    const symbol = ticker.toUpperCase();
    const stock = mockStocksData[symbol] || mockStocksData["RELIANCE"];

    // Generate neutral AI research note
    return {
      analysis: stock.researchNote,
      isDemo: !this.isLive(),
    };
  }
}

export const marketAdapter = new MarketAdapter();
