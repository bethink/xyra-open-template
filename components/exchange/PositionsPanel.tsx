'use client';

import React, { useState } from 'react';

// Mock data for all tabs
const MOCK_POSITIONS = [
  { symbol: 'BTC', size: '0.5', value: '$22,450.00', entryPrice: '$44,900', liqPrice: '$42,000', oraclePrice: '$44,850', margin: '$2,000', bestPrice: '$44,900', pnl: '+$225.00', tp_sl: '45,000 / 43,000' },
  { symbol: 'ETH', size: '5.0', value: '$8,500.00', entryPrice: '$1,700', liqPrice: '$1,650', oraclePrice: '$1,698', margin: '$500', bestPrice: '$1,700', pnl: '+$100.00', tp_sl: '1,750 / 1,650' },
  { symbol: 'SOL', size: '10.0', value: '$2,500.00', entryPrice: '$250', liqPrice: '$240', oraclePrice: '$248', margin: '$300', bestPrice: '$250', pnl: '+$80.00', tp_sl: '260 / 240' },
];

const MOCK_OPEN_ORDERS = [
  { symbol: 'BTC', type: 'Limit Buy', price: '$43,500', size: '0.25', time: '10:30 AM', status: 'Pending' },
  { symbol: 'ETH', type: 'Limit Sell', price: '$1,750', size: '2.0', time: '09:45 AM', status: 'Pending' },
  { symbol: 'SOL', type: 'Limit Buy', price: '$245', size: '5.0', time: '08:15 AM', status: 'Pending' },
];

const MOCK_ORDER_HISTORY = [
  { symbol: 'BTC', type: 'Open Long', price: '$44,900', size: '0.5', time: '2026-01-31 10:15', status: 'Filled' },
  { symbol: 'ETH', type: 'Open Short', price: '$1,700', size: '3.0', time: '2026-01-31 09:30', status: 'Filled' },
  { symbol: 'SOL', type: 'Close Long', price: '$185', size: '50', time: '2026-01-30 14:20', status: 'Filled' },
];

const MOCK_TRADE_HISTORY = [
  { symbol: 'BTC', side: 'Long', entry: '$44,900', exit: '$45,100', pnl: '+$100.00', size: '0.5', time: '2026-01-31 11:45' },
  { symbol: 'ETH', side: 'Short', entry: '$1,700', exit: '$1,695', pnl: '+$25.00', size: '5.0', time: '2026-01-30 13:20' },
  { symbol: 'SOL', side: 'Long', entry: '$250', exit: '$255', pnl: '+$50.00', size: '10.0', time: '2026-01-29 16:30' },
];

const MOCK_FUNDING_HISTORY = [
  { symbol: 'BTC', fundingRate: '0.0001', payment: '+$0.22', time: '2026-01-31 08:00', direction: 'Received' },
  { symbol: 'ETH', fundingRate: '0.00008', payment: '+$0.08', time: '2026-01-30 08:00', direction: 'Received' },
  { symbol: 'SOL', fundingRate: '0.00006', payment: '+$0.05', time: '2026-01-29 08:00', direction: 'Received' },
];

const MOCK_DEPOSIT_HISTORY = [
  { type: 'Deposit', amount: '$5,000', asset: 'USDT', status: 'Completed', time: '2026-01-31 10:00', txHash: '0x123...abc' },
  { type: 'Withdraw', amount: '$1,000', asset: 'USDT', status: 'Completed', time: '2026-01-30 15:30', txHash: '0x456...def' },
  { type: 'Deposit', amount: '$2,500', asset: 'USDT', status: 'Completed', time: '2026-01-29 14:15', txHash: '0x789...ghi' },
];

export default function PositionsPanel() {
  const tabs = ['Positions', 'Open Orders', 'Order History', 'Trade History', 'Funding History', 'Deposit/Withdraw History'];
  const [activeTab, setActiveTab] = useState('Positions');

  const renderContent = () => {
    switch (activeTab) {
      case 'Positions':
        return (
          <div className="w-full h-full overflow-auto custom-scrollbar">
            {/* Header Row */}
            <div className="grid grid-cols-10 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg-secondary sticky top-0">
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Symbol</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Size</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Value (USDT)</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Entry Price (USDT)</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Liq. Price (USDT)</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Oracle Price (USDT)</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Margin (USDT)</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Best Price (USDT)</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">PnL (USDT)</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">TP/SL</div>
            </div>
            {/* Data Rows */}
            {MOCK_POSITIONS.map((pos, idx) => (
              <div key={idx} className="grid grid-cols-10 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg hover:bg-brand-bg-secondary/30 transition-colors">
                <div className="text-[0.7rem] text-brand-text-primary font-medium">{pos.symbol}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{pos.size}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{pos.value}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{pos.entryPrice}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{pos.liqPrice}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{pos.oraclePrice}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{pos.margin}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{pos.bestPrice}</div>
                <div className="text-[0.7rem] text-brand-accent-green font-semibold">{pos.pnl}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{pos.tp_sl}</div>
              </div>
            ))}
          </div>
        );

      case 'Open Orders':
        return (
          <div className="w-full h-full overflow-auto custom-scrollbar">
            <div className="grid grid-cols-6 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg-secondary sticky top-0">
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Symbol</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Type</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Price</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Size</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Time</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Status</div>
            </div>
            {MOCK_OPEN_ORDERS.map((order, idx) => (
              <div key={idx} className="grid grid-cols-6 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg hover:bg-brand-bg-secondary/30 transition-colors">
                <div className="text-[0.7rem] text-brand-text-primary">{order.symbol}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{order.type}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{order.price}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{order.size}</div>
                <div className="text-[0.7rem] text-brand-text-secondary">{order.time}</div>
                <div className="text-[0.7rem] text-brand-accent-blue font-medium">{order.status}</div>
              </div>
            ))}
          </div>
        );

      case 'Order History':
        return (
          <div className="w-full h-full overflow-auto custom-scrollbar">
            <div className="grid grid-cols-6 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg-secondary sticky top-0">
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Symbol</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Type</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Price</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Size</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Time</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Status</div>
            </div>
            {MOCK_ORDER_HISTORY.map((order, idx) => (
              <div key={idx} className="grid grid-cols-6 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg hover:bg-brand-bg-secondary/30 transition-colors">
                <div className="text-[0.7rem] text-brand-text-primary">{order.symbol}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{order.type}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{order.price}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{order.size}</div>
                <div className="text-[0.7rem] text-brand-text-secondary">{order.time}</div>
                <div className="text-[0.7rem] text-brand-accent-green font-medium">{order.status}</div>
              </div>
            ))}
          </div>
        );

      case 'Trade History':
        return (
          <div className="w-full h-full overflow-auto custom-scrollbar">
            <div className="grid grid-cols-7 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg-secondary sticky top-0">
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Symbol</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Side</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Entry</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Exit</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">PnL</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Size</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Time</div>
            </div>
            {MOCK_TRADE_HISTORY.map((trade, idx) => (
              <div key={idx} className="grid grid-cols-7 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg hover:bg-brand-bg-secondary/30 transition-colors">
                <div className="text-[0.7rem] text-brand-text-primary">{trade.symbol}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{trade.side}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{trade.entry}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{trade.exit}</div>
                <div className="text-[0.7rem] text-brand-accent-green font-semibold">{trade.pnl}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{trade.size}</div>
                <div className="text-[0.7rem] text-brand-text-secondary">{trade.time}</div>
              </div>
            ))}
          </div>
        );

      case 'Funding History':
        return (
          <div className="w-full h-full overflow-auto custom-scrollbar">
            <div className="grid grid-cols-5 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg-secondary sticky top-0">
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Symbol</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Funding Rate</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Payment</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Time</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Direction</div>
            </div>
            {MOCK_FUNDING_HISTORY.map((funding, idx) => (
              <div key={idx} className="grid grid-cols-5 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg hover:bg-brand-bg-secondary/30 transition-colors">
                <div className="text-[0.7rem] text-brand-text-primary">{funding.symbol}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{funding.fundingRate}</div>
                <div className="text-[0.7rem] text-brand-accent-green">{funding.payment}</div>
                <div className="text-[0.7rem] text-brand-text-secondary">{funding.time}</div>
                <div className="text-[0.7rem] text-brand-accent-green font-medium">{funding.direction}</div>
              </div>
            ))}
          </div>
        );

      case 'Deposit/Withdraw History':
        return (
          <div className="w-full h-full overflow-auto custom-scrollbar">
            <div className="grid grid-cols-6 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg-secondary sticky top-0">
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Type</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Amount</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Asset</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Status</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Time</div>
              <div className="text-[0.65rem] font-semibold text-brand-text-primary">Tx Hash</div>
            </div>
            {MOCK_DEPOSIT_HISTORY.map((deposit, idx) => (
              <div key={idx} className="grid grid-cols-6 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg hover:bg-brand-bg-secondary/30 transition-colors">
                <div className="text-[0.7rem] text-brand-text-primary">{deposit.type}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{deposit.amount}</div>
                <div className="text-[0.7rem] text-brand-text-primary">{deposit.asset}</div>
                <div className="text-[0.7rem] text-brand-accent-green font-medium">{deposit.status}</div>
                <div className="text-[0.7rem] text-brand-text-secondary">{deposit.time}</div>
                <div className="text-[0.7rem] text-brand-accent-cyan">{deposit.txHash}</div>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-brand-bg border-t border-brand-border">
      {/* Tab Navigation */}
      <div className="flex gap-8 px-4 py-2 border-b border-brand-border bg-brand-bg overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          const count = tab === 'Positions' ? MOCK_POSITIONS.length : null;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-[0.75rem] font-medium whitespace-nowrap pb-2 border-b-2 transition-all ${
                isActive
                  ? 'text-brand-text-primary border-brand-accent-cyan'
                  : 'text-brand-text-secondary border-transparent hover:text-brand-text-primary'
              }`}
            >
              {tab}
              {count !== null && isActive && <span className="ml-1 text-brand-accent-cyan">{count}</span>}
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden bg-brand-bg">
        {renderContent()}
      </div>
    </div>
  );
}
