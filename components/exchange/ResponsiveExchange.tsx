'use client';

import React, { useState } from 'react';
import Header from '@/components/exchange/Header';
import TickerBar from '@/components/exchange/TickerBar';
import ChartSection from '@/components/exchange/ChartSection';
import OrderBook from '@/components/exchange/OrderBook';
import TradeForm from '@/components/exchange/TradeForm';
import PositionsPanel from '@/components/exchange/PositionsPanel';

export default function ResponsiveExchange() {
  const [isTradeDrawerOpen, setIsTradeDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-text-primary font-sans">
      {/* 1. Header (Fixed Height 56px) */}
      <Header />

      {/* 2. Main Content Area */}
      <main className="flex-1 flex mt-16 overflow-hidden gap-2 p-2">
        {/* MAIN WRAPPER: Ticker, Chart, Positions, OrderBook */}
        <div className="flex-1 flex flex-col min-w-0 gap-2">
          {/* TOP SECTION: Ticker + Chart + OrderBook */}
          <div className="flex flex-row w-full flex-1 min-h-0 gap-2">
            {/* LEFT COLUMN: Ticker + Chart (80%) */}
            <div className="w-[80%] flex flex-col gap-2 min-h-0">
              {/* Ticker Bar */}
              <div className="shrink-0 border border-brand-border rounded-lg bg-brand-bg">
                <TickerBar />
              </div>
              {/* Chart Section with specific fixed height */}
              <div className="h-[38.25rem] flex-1 min-h-0 overflow-hidden border border-brand-border rounded-lg bg-brand-bg">
                <ChartSection />
              </div>
            </div>

            {/* MIDDLE COLUMN: Orderbook (20%) - Hidden on lg and below */}
            <div className="w-[20%] flex flex-col bg-brand-bg hidden lg:flex border border-brand-border rounded-lg min-h-0 overflow-hidden">
              <OrderBook />
            </div>
          </div>

          {/* BOTTOM SECTION: PositionsPanel */}
          <div className="min-h-[300px] border border-brand-border rounded-lg overflow-hidden bg-brand-bg">
            <PositionsPanel />
          </div>
        </div>

        {/* RIGHT COLUMN: TradeForm (20%) - Separate */}
        <div className="w-[20%] flex flex-col bg-brand-bg hidden xl:flex border border-brand-border rounded-lg min-h-0 overflow-hidden">
          <TradeForm />
        </div>
      </main>
    </div>
  );
}
