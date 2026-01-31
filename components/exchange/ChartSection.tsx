'use client';

import React from 'react';

export default function ChartSection() {
  return (
    <div className="flex flex-col h-full w-full overflow-hidden" style={{ backgroundColor: 'var(--brand-bg)', borderRight: '1px solid var(--brand-border)' }}>
      {/* Chart Header */}
      <div className="flex items-center justify-between px-4 py-2" style={{ borderBottom: '1px solid var(--brand-border)', backgroundColor: 'var(--brand-bg)' }}>
        <div className="flex items-center gap-4">
          <span className="font-bold" style={{ fontSize: 'var(--brand-font-size-sm)', color: 'var(--brand-text-secondary)' }}>15min</span>
          <span className="font-mono" style={{ fontSize: 'var(--brand-font-size-md)', color: 'var(--brand-text-primary)' }}>88,939.00</span>
          <span style={{ fontSize: 'var(--brand-font-size-sm)', color: 'var(--brand-accent-red)' }}>-1.22%</span>
        </div>
        <div className="flex items-center gap-2" style={{ fontSize: 'var(--brand-font-size-xs)', color: 'var(--brand-text-secondary)' }}>
          <button className="px-2 py-1 rounded transition-colors" style={{ cursor: 'pointer' }}>1m</button>
          <button className="px-2 py-1 rounded transition-colors" style={{ cursor: 'pointer' }}>5m</button>
          <button className="px-2 py-1 rounded" style={{ backgroundColor: 'var(--brand-bg-secondary)', color: 'var(--brand-accent-cyan)', cursor: 'pointer' }}>15m</button>
          <button className="px-2 py-1 rounded transition-colors" style={{ cursor: 'pointer' }}>1h</button>
          <button className="px-2 py-1 rounded transition-colors" style={{ cursor: 'pointer' }}>4h</button>
          <button className="px-2 py-1 rounded transition-colors" style={{ cursor: 'pointer' }}>1D</button>
        </div>
      </div>

      {/* Chart Placeholder - Static Grid Pattern */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center" style={{ backgroundColor: 'var(--brand-bg)' }}>
        {/* Grid Background */}
        <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="var(--brand-accent-cyan)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Chart Info Text */}
        <div className="relative z-10 text-center">
          <div className="font-bold mb-2" style={{ fontSize: 'var(--brand-font-size-md)', color: 'var(--brand-accent-cyan)' }}>TradingView Advanced Chart</div>
          <div style={{ fontSize: 'var(--brand-font-size-sm)', color: 'var(--brand-text-secondary)' }}>Real-time market data unavailable - showing static view</div>
          <div className="font-mono mt-4" style={{ fontSize: 'var(--brand-font-size-md)', color: 'var(--brand-text-primary)' }}>BTC/USDT @ 88,939.00</div>
        </div>

        {/* Candlestick Pattern Visualization */}
        <div className="absolute bottom-0 left-0 right-0 h-[60%] flex items-end justify-center gap-1 px-8">
          {[65, 72, 58, 78, 85, 72, 68, 81, 76, 69, 74, 62, 71, 79, 64, 73, 68, 75].map((height, i) => (
            <div
              key={i}
              className="flex-1"
              style={{
                height: `${height}%`,
                backgroundColor: i % 2 === 0 ? 'rgba(14, 203, 129, 0.2)' : 'rgba(246, 70, 93, 0.2)',
                border: '1px solid rgba(43, 49, 57, 0.5)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
