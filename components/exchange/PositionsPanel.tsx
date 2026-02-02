'use client';

import React, { useState, useEffect } from 'react';
import {
  getPositions,
  getOpenOrders,
  getOrderHistory,
  getTradeHistory,
  getFills,
  getMarketSymbol
} from '@/utils/xyraApi';

// Order type mappings
const ORDER_TYPES: { [key: number]: string } = {
  1: 'Open Long',
  2: 'Open Short',
  3: 'Increase Long',
  4: 'Increase Short',
  5: 'Decrease Long',
  6: 'Decrease Short',
  7: 'Close Long',
  8: 'Close Short'
};

const getOrderTypeLabel = (type: number): string => ORDER_TYPES[type] || 'Unknown';

const formatDate = (timestamp: number | string): string => {
  if (!timestamp) return '-';
  // If timestamp is in seconds (e.g. 174...), multiply by 1000
  const ts = timestamp.toString().length === 10 ? Number(timestamp) * 1000 : Number(timestamp);
  return new Date(ts).toLocaleString();
};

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
  const [data, setData] = useState<any>({
    positions: [],
    openOrders: [],
    orderHistory: [],
    tradeHistory: [],
    fundingHistory: [],
    deposits: []
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const userAddress = undefined; // API functions will use USER_ADDRESS from xyraApi
        const newData = { ...data };

        switch (activeTab) {
          case 'Positions':
            const positions = await getPositions(userAddress);
            newData.positions = positions;
            break;
          case 'Open Orders':
            const openOrders = await getOpenOrders(userAddress);
            newData.openOrders = openOrders;
            break;
          case 'Order History':
            const orderHistory = await getOrderHistory(userAddress);
            newData.orderHistory = orderHistory;
            break;
          case 'Trade History':
            const tradeHistory = await getTradeHistory(userAddress);
            newData.tradeHistory = tradeHistory;
            break;
          case 'Funding History':
            const fills = await getFills(userAddress);
            newData.fundingHistory = fills;
            break;
          default:
            break;
        }
        setData(newData);
      } catch (error) {
        console.error("Failed to fetch panel data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [activeTab]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex-1 flex flex-col items-center justify-center text-brand-text-secondary min-h-[150px]">
          <span className="text-[0.75rem] animate-pulse">Loading data...</span>
        </div>
      );
    }

    switch (activeTab) {
      case 'Positions':
        return (
          <div className="w-full h-full overflow-auto custom-scrollbar">
            {/* Header Row */}
            <div className="grid grid-cols-10 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg-secondary sticky top-0">
              <div className="text-2xs font-semibold text-brand-text-primary">Symbol</div>
              <div className="text-2xs font-semibold text-brand-text-primary">Size</div>
              <div className="text-2xs font-semibold text-brand-text-primary">Value (USDT)</div>
              <div className="text-2xs font-semibold text-brand-text-primary">Entry Price (USDT)</div>
              <div className="text-2xs font-semibold text-brand-text-primary">Liq. Price (USDT)</div>
              <div className="text-2xs font-semibold text-brand-text-primary">Oracle Price (USDT)</div>
              <div className="text-2xs font-semibold text-brand-text-primary">Margin (USDT)</div>
              <div className="text-2xs font-semibold text-brand-text-primary">Best Price (USDT)</div>
              <div className="text-2xs font-semibold text-brand-text-primary">PnL (USDT)</div>
              <div className="text-2xs font-semibold text-brand-text-primary">TP/SL</div>
            </div>
            {/* Data Rows */}
            {(!data.positions || data.positions.length === 0) ? (
              <div className="flex-1 flex flex-col items-center justify-center text-brand-text-secondary min-h-[100px]">
                <span className="text-[0.75rem]">No Open Positions</span>
              </div>
            ) : (
              data.positions.map((pos: any, idx: number) => (
                <div key={idx} className="grid grid-cols-10 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg hover:bg-brand-bg-secondary/30 transition-colors">
                  <div className="text-[0.7rem] text-brand-text-primary font-medium flex flex-col gap-1">
                    <div>{getMarketSymbol(pos.market_id)}</div>
                    <div className={`text-[0.625rem] ${pos.trade_side ? 'text-brand-accent-green' : 'text-brand-accent-red'}`}>
                      {pos.leverage}x • {pos.trade_side ? 'Long' : 'Short'}
                    </div>
                  </div>
                  <div className="text-xs text-brand-text-primary">{pos.size}</div>
                  <div className="text-xs text-brand-text-primary">{Number(pos.value || 0).toFixed(2)}</div>
                  <div className="text-xs text-brand-text-primary">{Number(pos.entry_price || 0).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 2 })}</div>
                  <div className="text-xs text-brand-text-primary">{pos.liq_price ? Number(pos.liq_price).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 2 }) : '-'}</div>
                  <div className="text-xs text-brand-text-primary">{pos.oracle_price ? Number(pos.oracle_price).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 2 }) : '-'}</div>
                  <div className="text-xs text-brand-text-primary">{Number(pos.margin || 0).toFixed(2)}</div>
                  <div className="text-xs text-brand-text-primary">{Number(pos.entry_price || 0).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 2 })}</div>
                  <div className="text-[0.7rem] font-semibold flex flex-col">
                    <div className={`${Number(pos.pnl) >= 0 ? 'text-brand-accent-green' : 'text-brand-accent-red'}`}>{Number(pos.pnl || 0).toFixed(2)}</div>
                    <div className={`text-[0.625rem] ${Number(pos.pnl) >= 0 ? 'text-brand-accent-green' : 'text-brand-accent-red'}`}>({pos.pnl_percentage || '0.00'}%)</div>
                  </div>
                  <div className="text-xs text-brand-text-primary">{pos.tp ? Number(pos.tp).toFixed(2) : '0'} / {pos.sl ? Number(pos.sl).toFixed(2) : '0'}</div>
                </div>
              ))
            )}
          </div>
        );

      case 'Open Orders':
        return (
          <div className="w-full h-full overflow-auto custom-scrollbar">
            <div className="grid grid-cols-6 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg-secondary sticky top-0">
              <div className="text-2xs font-semibold text-brand-text-primary">Symbol</div>
              <div className="text-2xs font-semibold text-brand-text-primary">Type</div>
              <div className="text-2xs font-semibold text-brand-text-primary">Price</div>
              <div className="text-2xs font-semibold text-brand-text-primary">Size</div>
              <div className="text-2xs font-semibold text-brand-text-primary">Time</div>
              <div className="text-2xs font-semibold text-brand-text-primary">Status</div>
            </div>
            {(!data.openOrders || data.openOrders.length === 0) ? (
              <div className="flex-1 flex flex-col items-center justify-center text-brand-text-secondary min-h-[100px]">
                <span className="text-[0.75rem]">No Open Orders</span>
              </div>
            ) : (
              data.openOrders.map((order: any, idx: number) => (
                <div key={idx} className="grid grid-cols-6 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg hover:bg-brand-bg-secondary/30 transition-colors">
                  <div className="text-xs text-brand-text-primary font-bold">{getMarketSymbol(order.market_id)}</div>
                  <div className="text-xs text-brand-text-primary">{getOrderTypeLabel(order.order_type)}</div>
                  <div className="text-xs text-brand-text-primary">{order.price}</div>
                  <div className="text-xs text-brand-text-primary">{order.remaining_size} / {order.total_size}</div>
                  <div className="text-[0.7rem] text-brand-text-secondary">-</div>
                  <div className="text-[0.7rem] text-brand-accent-blue font-medium">Open</div>
                </div>
              ))
            )}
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
            {(!data.orderHistory || data.orderHistory.length === 0) ? (
              <div className="flex-1 flex flex-col items-center justify-center text-brand-text-secondary min-h-[100px]">
                <span className="text-[0.75rem]">No Order History</span>
              </div>
            ) : (
              data.orderHistory.map((order: any, idx: number) => (
                <div key={idx} className="grid grid-cols-6 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg hover:bg-brand-bg-secondary/30 transition-colors">
                  <div className="text-xs text-brand-text-primary font-bold">{getMarketSymbol(order.market_id)}</div>
                  <div className="text-xs text-brand-text-primary">{getOrderTypeLabel(order.order_type)}</div>
                  <div className="text-xs text-brand-text-primary">{order.price}</div>
                  <div className="text-xs text-brand-text-primary">{order.size}</div>
                  <div className="text-[0.7rem] text-brand-text-secondary">{formatDate(order.timestamp)}</div>
                  <div className="text-[0.7rem] text-brand-accent-green font-medium">{order.status || 'Filled'}</div>
                </div>
              ))
            )}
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
            {(!data.tradeHistory || data.tradeHistory.length === 0) ? (
              <div className="flex-1 flex flex-col items-center justify-center text-brand-text-secondary min-h-[100px]">
                <span className="text-[0.75rem]">No Trade History</span>
              </div>
            ) : (
              data.tradeHistory.map((trade: any, idx: number) => (
                <div key={idx} className="grid grid-cols-7 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg hover:bg-brand-bg-secondary/30 transition-colors">
                  <div className="text-xs text-brand-text-primary font-bold">{getMarketSymbol(trade.market_id)}</div>
                  <div className="text-xs text-brand-text-primary">{trade.leverage}x</div>
                  <div className="text-xs text-brand-text-primary">{trade.price}</div>
                  <div className="text-xs text-brand-text-primary">-</div>
                  <div className={`text-[0.7rem] font-semibold ${Number(trade.pnl) >= 0 ? 'text-brand-accent-green' : 'text-brand-accent-red'}`}>{trade.pnl || '0.00'}</div>
                  <div className="text-xs text-brand-text-primary">{trade.size}</div>
                  <div className="text-[0.7rem] text-brand-text-secondary">{formatDate(trade.timestamp)}</div>
                </div>
              ))
            )}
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
            {(!data.fundingHistory || data.fundingHistory.length === 0) ? (
              <div className="flex-1 flex flex-col items-center justify-center text-brand-text-secondary min-h-[100px]">
                <span className="text-[0.75rem]">No Funding History</span>
              </div>
            ) : (
              data.fundingHistory.map((funding: any, idx: number) => (
                <div key={idx} className="grid grid-cols-5 gap-3 px-4 py-2 border-b border-brand-border bg-brand-bg hover:bg-brand-bg-secondary/30 transition-colors">
                  <div className="text-xs text-brand-text-primary font-bold">{funding.symbol || 'BTC'}</div>
                  <div className="text-xs text-brand-text-primary">{funding.rate || '0.0001'}</div>
                  <div className="text-[0.7rem] text-brand-accent-green">{funding.payment || '0.00'}</div>
                  <div className="text-[0.7rem] text-brand-text-secondary">{formatDate(funding.timestamp || funding.time)}</div>
                  <div className="text-[0.7rem] text-brand-accent-green font-medium">{funding.side || 'Received'}</div>
                </div>
              ))
            )}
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
                <div className="text-xs text-brand-text-primary">{deposit.type}</div>
                <div className="text-xs text-brand-text-primary">{deposit.amount}</div>
                <div className="text-xs text-brand-text-primary">{deposit.asset}</div>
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
    <div className="w-full h-full flex flex-col bg-brand-bg">
      {/* Tab Navigation */}
      <div className="flex gap-8 px-4 py-2 border-b border-brand-border bg-brand-bg overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          const count = tab === 'Positions' ? MOCK_POSITIONS.length : null;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-sm font-medium whitespace-nowrap pb-2 border-b-2 transition-all ${isActive
                ? 'text-brand-text-primary border-brand-accent-cyan'
                : 'text-brand-text-secondary border-transparent hover:text-brand-text-primary'
                }`}
            >
              {tab}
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
