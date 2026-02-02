'use client';

import React from 'react';
import { AdvancedRealTimeChart } from 'react-ts-tradingview-widgets';

export default function ChartSection() {
  return (
    // <div className="flex flex-col h-full w-full overflow-hidden bg-brand-bg">
    //   {/* Chart controls bar */}
    //   <div className="flex items-center justify-between px-4 py-2 bg-brand-bg border-b border-brand-border">
    //     {/* Left side: Time intervals */}
    //     <div className="flex gap-1">
    //       <button className="px-2 py-1 rounded transition-colors cursor-pointer">1m</button>
    //       <button className="px-2 py-1 rounded transition-colors cursor-pointer">5m</button>
    //       <button className="px-2 py-1 rounded bg-brand-secondary text-brand-accent-cyan cursor-pointer">15m</button>
    //       <button className="px-2 py-1 rounded transition-colors cursor-pointer">1h</button>
    //       <button className="px-2 py-1 rounded transition-colors cursor-pointer">4h</button>
    //       <button className="px-2 py-1 rounded transition-colors cursor-pointer">1D</button>
    //     </div>
    //   </div>

    //   {/* Chart Placeholder - Static Grid Pattern */}
    //   <div className="flex-1 relative overflow-hidden flex items-center justify-center bg-brand-bg">
    //     {/* Grid Background */}
    //     <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="none">
    //       <defs>
    //         <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
    //           <path d="M 50 0 L 0 0 0 50" fill="none" stroke="var(--brand-accent-cyan)" strokeWidth="0.5" />
    //         </pattern>
    //       </defs>
    //       <rect width="100%" height="100%" fill="url(#grid)" />
    //     </svg>

    //     {/* Chart Info Text */}
    //     <div className="relative z-10 text-center">
    //       <div className="text-md font-bold mb-2 text-brand-accent-cyan">TradingView Advanced Chart</div>
    //       <div className="text-sm text-brand-text-secondary">Real-time market data unavailable - showing static view</div>
    //       <div className="text-md font-mono mt-4 text-brand-text-primary">BTC/USDT @ 88,939.00</div>
    //     </div>

    //     {/* Candlestick Pattern Visualization */}
    //     <div className="absolute bottom-0 left-0 right-0 h-[60%] flex items-end justify-center gap-1 px-8">
    //       {[65, 72, 58, 78, 85, 72, 68, 81, 76, 69, 74, 62, 71, 79, 64, 73, 68, 75].map((height, i) => (
    //         <div
    //           key={i}
    //           className="flex-1"
    //           style={{
    //             height: `${height}%`,
    //             backgroundColor: i % 2 === 0 ? 'rgba(14, 203, 129, 0.2)' : 'rgba(246, 70, 93, 0.2)',
    //             border: '1px solid rgba(43, 49, 57, 0.5)',
    //           }}
    //         />
    //       ))}
    //     </div>
    //   </div>
    // </div>
    <div className="flex flex-col h-full w-full bg-black border-r border-[#1E2026] overflow-hidden">
      <div className="flex-1 w-full h-full">
        <AdvancedRealTimeChart
          theme="dark"
          autosize
          symbol="BINANCE:BTCUSDT"
          interval="15"
          timezone="Etc/UTC"
          style="1"
          locale="en"
          toolbar_bg="#1E2329"
          enable_publishing={false}
          hide_top_toolbar={false}
          hide_side_toolbar={false}
          allow_symbol_change={true}
          container_id="tradingview_widget"
          copyrightStyles={{ parent: { fontSize: '0px' }, link: { display: 'none' }, span: { display: 'none' } }}
        />
      </div>
    </div>
  );
}
