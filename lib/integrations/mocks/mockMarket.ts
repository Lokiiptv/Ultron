import { StockQuote } from "../../types";

export const mockStocksData: Record<string, StockQuote> = {
  RELIANCE: {
    ticker: "RELIANCE",
    name: "Reliance Industries Ltd",
    exchange: "NSE",
    price: 2984.50,
    change: 32.80,
    changePercent: 1.11,
    sma50: 2942.10,
    sma200: 2810.45,
    rsi14: 58.4,
    volume: "8.42M",
    candles: [
      { time: "09:30", open: 2955.0, high: 2968.0, low: 2952.0, close: 2964.5, volume: 1200000 },
      { time: "10:30", open: 2964.5, high: 2978.0, low: 2960.0, close: 2972.0, volume: 1450000 },
      { time: "11:30", open: 2972.0, high: 2980.5, low: 2968.0, close: 2979.0, volume: 1100000 },
      { time: "12:30", open: 2979.0, high: 2986.0, low: 2975.0, close: 2981.5, volume: 980000 },
      { time: "13:30", open: 2981.5, high: 2992.0, low: 2980.0, close: 2988.0, volume: 1650000 },
      { time: "14:30", open: 2988.0, high: 2995.5, low: 2982.0, close: 2984.5, volume: 2040000 },
    ],
    news: [
      {
        title: "Reliance Retail expands omnichannel electronics supply chain across Tier 2 hubs",
        source: "The Economic Times",
        time: "3 hours ago",
      },
      {
        title: "Jio Infocomm reports 12% YoY ARPU increase amid cloud 5G expansion",
        source: "Mint",
        time: "6 hours ago",
      },
    ],
    researchNote: {
      trend: "Moderately Bullish. Trading comfortably above both 50-DMA (2942.10) and 200-DMA (2810.45).",
      keyLevels: { support: 2930.00, resistance: 3010.00 },
      risks: [
        "Crude oil volatility impacting downstream refining margins",
        "Capex intensity in green energy transition",
      ],
      whatToWatch: [
        "Upcoming quarterly retail margin announcements",
        "Volume sustained above the 2980 pivot zone",
      ],
      summary: "Consolidating near all-time high territory. Momentum indicators (RSI 58.4) indicate healthy expansion without overbought divergence. Research only · Not financial advice.",
    },
  },
  TCS: {
    ticker: "TCS",
    name: "Tata Consultancy Services",
    exchange: "NSE",
    price: 4120.25,
    change: -18.75,
    changePercent: -0.45,
    sma50: 4185.00,
    sma200: 3950.80,
    rsi14: 46.2,
    volume: "2.18M",
    candles: [
      { time: "09:30", open: 4140.0, high: 4148.0, low: 4125.0, close: 4132.0, volume: 380000 },
      { time: "10:30", open: 4132.0, high: 4136.0, low: 4118.0, close: 4122.0, volume: 420000 },
      { time: "11:30", open: 4122.0, high: 4128.0, low: 4115.0, close: 4119.5, volume: 310000 },
      { time: "12:30", open: 4119.5, high: 4125.0, low: 4110.0, close: 4124.0, volume: 290000 },
      { time: "13:30", open: 4124.0, high: 4130.0, low: 4118.0, close: 4126.0, volume: 350000 },
      { time: "14:30", open: 4126.0, high: 4129.0, low: 4114.0, close: 4120.25, volume: 430000 },
    ],
    news: [
      {
        title: "TCS bags $1.2B digital transformation deal with European logistics conglomerate",
        source: "Business Standard",
        time: "4 hours ago",
      },
      {
        title: "Indian IT sector outlook improves as BFSI client discretionary spending recovers",
        source: "Reuters",
        time: "10 hours ago",
      },
    ],
    researchNote: {
      trend: "Neutral / Rangebound. Trading slightly below 50-DMA (4185) but supported by 200-DMA (3950.80).",
      keyLevels: { support: 4080.00, resistance: 4220.00 },
      risks: [
        "Slower conversion cycles on large AI enterprise deals",
        "Currency fluctuations against GBP and Euro",
      ],
      whatToWatch: [
        "Total Contract Value (TCV) in the next earnings disclosure",
        "Support hold at the psychological 4100 mark",
      ],
      summary: "Steady blue-chip profile showing consolidation after recent tech rally. RSI at 46.2 reflects balanced market posture. Research only · Not financial advice.",
    },
  },
  NVDA: {
    ticker: "NVDA",
    name: "NVIDIA Corporation",
    exchange: "NASDAQ",
    price: 138.65,
    change: 4.25,
    changePercent: 3.16,
    sma50: 128.40,
    sma200: 104.10,
    rsi14: 67.8,
    volume: "48.9M",
    candles: [
      { time: "09:30", open: 134.5, high: 136.2, low: 134.0, close: 135.8, volume: 8200000 },
      { time: "10:30", open: 135.8, high: 137.4, low: 135.5, close: 136.9, volume: 9100000 },
      { time: "11:30", open: 136.9, high: 138.1, low: 136.5, close: 137.8, volume: 7400000 },
      { time: "12:30", open: 137.8, high: 138.5, low: 137.2, close: 138.0, volume: 6800000 },
      { time: "13:30", open: 138.0, high: 139.2, low: 137.9, close: 138.9, volume: 8500000 },
      { time: "14:30", open: 138.9, high: 139.6, low: 138.2, close: 138.65, volume: 8900000 },
    ],
    news: [
      {
        title: "Next-gen Blackwell architecture deployment expands across hyperscale cloud providers",
        source: "Bloomberg",
        time: "2 hours ago",
      },
      {
        title: "Enterprise AI infrastructure spend projected to top $250B annually",
        source: "CNBC",
        time: "5 hours ago",
      },
    ],
    researchNote: {
      trend: "Strong Bullish. Sustained momentum well above both 50-DMA ($128.40) and 200-DMA ($104.10).",
      keyLevels: { support: 132.50, resistance: 142.00 },
      risks: [
        "Semiconductor foundry supply constraints",
        "High valuation multiples demanding flawless quarterly execution",
      ],
      whatToWatch: [
        "Data center revenue guidance in next earnings release",
        "RSI approaching near-term overbought boundary (67.8)",
      ],
      summary: "Pacing market leadership on relentless generative AI acceleration demand. Watch resistance at $142. Research only · Not financial advice.",
    },
  },
};
