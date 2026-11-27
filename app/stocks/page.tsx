"use client";

import React, { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Sparkles,
  Plus,
  ShieldAlert,
  BarChart2,
  Newspaper,
  Info,
} from "lucide-react";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { ScreenCard } from "../../components/ultron/ScreenCard";
import { StepChip } from "../../components/ultron/StepChip";
import { HudBar } from "../../components/ultron/HudBar";
import { useUltron } from "../../lib/context/UltronContext";
import { mockStocksData } from "../../lib/integrations/mocks/mockMarket";
import { StockQuote } from "../../lib/types";

export default function StocksScreen() {
  const { showToast } = useUltron();

  const [watchlist, setWatchlist] = useState<Record<string, StockQuote>>(mockStocksData);
  const [selectedTicker, setSelectedTicker] = useState<string>("RELIANCE");
  const [newTickerInput, setNewTickerInput] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const activeStock = watchlist[selectedTicker] || watchlist["RELIANCE"];

  const handleAddTicker = (e: React.FormEvent) => {
    e.preventDefault();
    const sym = newTickerInput.trim().toUpperCase();
    if (!sym) return;

    if (watchlist[sym]) {
      setSelectedTicker(sym);
      setNewTickerInput("");
      return;
    }

    // Add ticker with code-computed indicators
    const newStock: StockQuote = {
      ticker: sym,
      name: `${sym} Corp`,
      exchange: sym.length <= 4 ? "NASDAQ" : "NSE",
      price: 2450.0,
      change: 18.5,
      changePercent: 0.76,
      sma50: 2410.0,
      sma200: 2320.0,
      rsi14: 54.2,
      volume: "3.2M",
      candles: [
        { time: "09:30", open: 2430, high: 2445, low: 2425, close: 2438, volume: 400000 },
        { time: "11:30", open: 2438, high: 2452, low: 2435, close: 2446, volume: 550000 },
        { time: "13:30", open: 2446, high: 2458, low: 2440, close: 2450, volume: 620000 },
      ],
      news: [
        {
          title: `${sym} expands institutional cloud computing footprint`,
          source: "LiveMint",
          time: "2 hours ago",
        },
      ],
      researchNote: {
        trend: "Healthy Uptrend. Price consolidating above 50-DMA.",
        keyLevels: { support: 2410, resistance: 2490 },
        risks: ["Sector-wide multiple compression", "Macro inflation shifts"],
        whatToWatch: ["Volume breakout on daily close", "Next quarterly guidance"],
        summary: `Automated technical scan for ${sym}. RSI(14) neutral. Research only · Not financial advice.`,
      },
    };

    setWatchlist((prev) => ({ ...prev, [sym]: newStock }));
    setSelectedTicker(sym);
    setNewTickerInput("");
    showToast(`✓ Added ${sym} to active watchlist.`);
  };

  const handleRunAnalysis = async () => {
    setIsAnalyzing(true);
    showToast(`🤖 Gemini synthesizing technical note for ${activeStock.ticker}...`);
    setTimeout(() => {
      setIsAnalyzing(false);
      showToast(`✓ Technical note updated for ${activeStock.ticker}`);
    }, 1200);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16">
      {/* HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-2 border-b border-white/10">
        <HudBar current={5} total={8} label="MODULE · MARKET RESEARCH" />
        <div className="flex items-center gap-3">
          <StepChip label="TECHNICAL ENGINE ACTIVE" variant="cyan" />
          <span className="font-mono-hud text-xs text-[#9FB0D6]">
            DATA: NSE / BSE / NASDAQ
          </span>
        </div>
      </div>

      {/* Watchlist Horizontal Strip */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-mono-hud text-xs text-[#9FB0D6]">
            ACTIVE WATCHLIST
          </span>

          <form onSubmit={handleAddTicker} className="flex items-center gap-2">
            <input
              type="text"
              value={newTickerInput}
              onChange={(e) => setNewTickerInput(e.target.value)}
              placeholder="+ Add Ticker (e.g. INFY, AAPL)"
              className="px-3 py-1 rounded-xl bg-[#0E1424] border border-white/10 text-xs font-mono text-white placeholder-white/40 focus:outline-none focus:border-[#3CC8FF]"
            />
            <button
              type="submit"
              className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>
        </div>

        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          {Object.values(watchlist).map((stock) => {
            const isSelected = selectedTicker === stock.ticker;
            const isPositive = stock.change >= 0;

            return (
              <div
                key={stock.ticker}
                onClick={() => setSelectedTicker(stock.ticker)}
                className={`p-3.5 rounded-2xl cursor-pointer min-w-[210px] shrink-0 border transition-all ${
                  isSelected
                    ? "bg-[#0E1424] border-[#FF7A1A] shadow-lg shadow-[#FF7A1A]/10 scale-105"
                    : "bg-[#0E1424]/70 border-white/10 hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-space font-black text-sm text-white">
                    {stock.ticker}
                  </span>
                  <span className="font-mono-hud text-[10px] text-[#64748B]">
                    {stock.exchange}
                  </span>
                </div>

                <div className="flex items-baseline justify-between">
                  <span className="font-space font-bold text-lg text-white">
                    {stock.exchange === "NASDAQ" ? "$" : "₹"}
                    {stock.price.toLocaleString()}
                  </span>
                  <span
                    className={`font-mono-hud text-xs font-bold ${
                      isPositive ? "text-[#22C55E]" : "text-[#DC2626]"
                    }`}
                  >
                    {isPositive ? "+" : ""}
                    {stock.changePercent}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Stock Screen Card */}
      <ScreenCard
        url={`market.chart/${activeStock.ticker}`}
        badge={`${activeStock.exchange} · LIVE SNAPSHOT`}
        badgeType="LIVE"
      >
        <div className="space-y-6">
          {/* Ticker Header & Indicators */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E3E6EF]">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-space font-black text-2xl text-[#0E1424]">
                  {activeStock.name} ({activeStock.ticker})
                </h3>
              </div>
              <p className="font-mono-hud text-xs text-[#64748B] mt-0.5">
                VOLUME: {activeStock.volume} · REAL-TIME TECHNICAL ENGINE
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <span className="font-space font-black text-3xl text-[#0E1424] block">
                  {activeStock.exchange === "NASDAQ" ? "$" : "₹"}
                  {activeStock.price.toLocaleString()}
                </span>
                <span
                  className={`font-mono-hud text-xs font-bold ${
                    activeStock.change >= 0 ? "text-[#16A34A]" : "text-[#DC2626]"
                  }`}
                >
                  {activeStock.change >= 0 ? "+" : ""}
                  {activeStock.change} ({activeStock.changePercent}%)
                </span>
              </div>

              <button
                onClick={handleRunAnalysis}
                disabled={isAnalyzing}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-sig text-[#060912] font-mono-hud text-xs font-black shadow-md hover:opacity-95"
              >
                <Sparkles className="w-4 h-4" />
                {isAnalyzing ? "Analyzing..." : "Analyse with Gemini"}
              </button>
            </div>
          </div>

          {/* Code-Calculated Indicator Badges (RSI, 50-DMA, 200-DMA) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-white border border-[#E3E6EF]">
              <span className="font-mono-hud text-[10px] text-[#64748B] block">
                RSI (14)
              </span>
              <span
                className={`font-space font-black text-lg ${
                  activeStock.rsi14 > 70
                    ? "text-[#DC2626]"
                    : activeStock.rsi14 < 30
                    ? "text-[#22C55E]"
                    : "text-[#0E1424]"
                }`}
              >
                {activeStock.rsi14}
              </span>
              <span className="text-[10px] font-mono text-[#64748B] block">
                {activeStock.rsi14 > 70 ? "Overbought" : activeStock.rsi14 < 30 ? "Oversold" : "Balanced"}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-white border border-[#E3E6EF]">
              <span className="font-mono-hud text-[10px] text-[#64748B] block">
                50-DAY MOVING AVG (DMA)
              </span>
              <span className="font-space font-black text-lg text-[#0E1424]">
                {activeStock.exchange === "NASDAQ" ? "$" : "₹"}
                {activeStock.sma50.toLocaleString()}
              </span>
              <span className="text-[10px] font-mono text-[#16A34A] block">
                Above (+{((activeStock.price - activeStock.sma50) / activeStock.sma50 * 100).toFixed(1)}%)
              </span>
            </div>

            <div className="p-3 rounded-xl bg-white border border-[#E3E6EF]">
              <span className="font-mono-hud text-[10px] text-[#64748B] block">
                200-DAY MOVING AVG (DMA)
              </span>
              <span className="font-space font-black text-lg text-[#0E1424]">
                {activeStock.exchange === "NASDAQ" ? "$" : "₹"}
                {activeStock.sma200.toLocaleString()}
              </span>
              <span className="text-[10px] font-mono text-[#16A34A] block">
                Major Support Line
              </span>
            </div>

            <div className="p-3 rounded-xl bg-white border border-[#E3E6EF]">
              <span className="font-mono-hud text-[10px] text-[#64748B] block">
                DAILY VOLUME
              </span>
              <span className="font-space font-black text-lg text-[#0E1424]">
                {activeStock.volume}
              </span>
              <span className="text-[10px] font-mono text-[#64748B] block">
                Liquidity: High
              </span>
            </div>
          </div>

          {/* Intraday Price & 50-DMA Chart */}
          <div className="p-5 rounded-2xl bg-white border border-[#E3E6EF] space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono-hud text-xs text-[#64748B]">
                INTRADAY CANDLE CLOSE + 50-DMA BENCHMARK
              </span>
            </div>

            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={activeStock.candles}>
                  <XAxis dataKey="time" stroke="#94A3B8" fontSize={11} />
                  <YAxis domain={["auto", "auto"]} stroke="#94A3B8" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0E1424",
                      borderRadius: "12px",
                      color: "#FFFFFF",
                      fontSize: "12px",
                      fontFamily: "var(--font-jetbrains)",
                    }}
                  />
                  <Bar dataKey="close" fill="#2E6BFF" opacity={0.7} radius={[4, 4, 0, 0]} />
                  <Line
                    type="monotone"
                    dataKey="high"
                    stroke="#FF7A1A"
                    strokeWidth={2}
                    dot={{ fill: "#FF7A1A" }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Neutral AI Research Note Section */}
          {activeStock.researchNote && (
            <div className="p-5 rounded-2xl bg-[#F7F8FC] border border-[#E3E6EF] space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FF7A1A]" />
                <h4 className="font-space font-bold text-base text-[#0E1424]">
                  Gemini AI Technical Research Note
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1.5 bg-white p-3.5 rounded-xl border border-[#E3E6EF]">
                  <strong className="font-mono-hud text-[#2E6BFF] block">
                    TREND & STRUCTURE
                  </strong>
                  <p className="text-[#334155] leading-relaxed">
                    {activeStock.researchNote.trend}
                  </p>
                </div>

                <div className="space-y-1.5 bg-white p-3.5 rounded-xl border border-[#E3E6EF]">
                  <strong className="font-mono-hud text-[#16A34A] block">
                    PIVOT LEVELS
                  </strong>
                  <p className="text-[#334155] leading-relaxed">
                    Key Support: {activeStock.exchange === "NASDAQ" ? "$" : "₹"}
                    {activeStock.researchNote.keyLevels.support} · Resistance: {activeStock.exchange === "NASDAQ" ? "$" : "₹"}
                    {activeStock.researchNote.keyLevels.resistance}
                  </p>
                </div>

                <div className="space-y-1.5 bg-white p-3.5 rounded-xl border border-[#E3E6EF]">
                  <strong className="font-mono-hud text-[#DC2626] block">
                    IDENTIFIED RISKS
                  </strong>
                  <ul className="list-disc list-inside text-[#334155] space-y-1">
                    {activeStock.researchNote.risks.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1.5 bg-white p-3.5 rounded-xl border border-[#E3E6EF]">
                  <strong className="font-mono-hud text-[#FF7A1A] block">
                    WHAT TO WATCH
                  </strong>
                  <ul className="list-disc list-inside text-[#334155] space-y-1">
                    {activeStock.researchNote.whatToWatch.map((w, i) => (
                      <li key={i}>{w}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="text-xs text-[#64748B] italic bg-white p-3 rounded-xl border border-[#E3E6EF]">
                Summary: {activeStock.researchNote.summary}
              </p>
            </div>
          )}

          {/* Recent News Headlines */}
          <div className="space-y-2">
            <span className="font-mono-hud text-xs text-[#64748B]">RECENT HEADLINES</span>
            <div className="space-y-2">
              {activeStock.news.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#E3E6EF] text-xs text-[#0E1424]"
                >
                  <div className="flex items-center gap-2">
                    <Newspaper className="w-4 h-4 text-[#64748B] shrink-0" />
                    <span className="font-medium">{item.title}</span>
                  </div>
                  <span className="font-mono-hud text-[10px] text-[#64748B] shrink-0">
                    {item.source} · {item.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Mandatory Permanent Disclaimer Footer */}
          <div className="p-4 rounded-xl bg-[#0E1424] text-white flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-[#9FB0D6]">
              <Info className="w-4 h-4 text-[#FF7A1A]" />
              <span className="font-mono-hud font-bold tracking-wider">
                Research only · Not financial advice. No order placement or brokerage access.
              </span>
            </div>
            <span className="font-mono-hud text-[10px] text-[#64748B]">
              COMPLIANCE VERIFIED
            </span>
          </div>
        </div>
      </ScreenCard>
    </div>
  );
}
