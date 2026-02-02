'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeftRight, Info } from 'lucide-react';
import { serverOpenPosition, serverClosePosition, serverGetLiquidationPrice } from '@/app/actions/trading';
import FundsTransferModal from './FundsTransferModal';
import { useMarketData } from '@/hooks/useMarketData';

interface TradeFormProps {
  defaultPair?: string;
}

export default function TradeForm({ defaultPair = 'BTC-PERP' }: TradeFormProps) {
  const userAddress = process.env.NEXT_PUBLIC_XYRA_USER_ADDRESS || '0x5433fda6bbc1f99d6886a3c615c876184fd2ae88b868aaf3a48b540395facbd1';
  const { marketData, accountInfo, positions, loading, error, refresh } = useMarketData(
    defaultPair,
    userAddress || null
  );

  const [mode, setMode] = useState('market');
  const [tab, setTab] = useState('Open');
  const [side, setSide] = useState('long');
  const [leverage, setLeverage] = useState(1);
  const [amount, setAmount] = useState('');
  const [price, setPrice] = useState('');
  const [sliderValue, setSliderValue] = useState(0);
  const [tpEnabled, setTpEnabled] = useState(false);
  const [tpValue, setTpValue] = useState('');
  const [slEnabled, setSlEnabled] = useState(false);
  const [slValue, setSlValue] = useState('');
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [liquidationPrice, setLiquidationPrice] = useState<number | null>(null);

  useEffect(() => {
    if (marketData?.currentPrice) {
      setPrice(marketData.currentPrice.toFixed(2));
    }
  }, [marketData]);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderValue(Number(e.target.value));
    if (accountInfo?.balance) {
      const percent = Number(e.target.value);
      const calcAmount = (accountInfo.balance * percent) / 100;
      setAmount(calcAmount.toFixed(2));
    }
  };

  const calculateLiquidationPrice = async () => {
    if (!amount || !leverage) return;

    try {
      const result = await serverGetLiquidationPrice(
        defaultPair,
        side as 'long' | 'short',
        leverage,
        Number(amount)
      );

      if (result.success && result.data) {
        setLiquidationPrice(result.data.liquidation_price);
      }
    } catch (err) {
      console.error('Failed to calculate liquidation price', err);
    }
  };

  useEffect(() => {
    if (amount && leverage) {
      calculateLiquidationPrice();
    }
  }, [amount, leverage, side]);

  const handleOrder = async (btnSide: 'long' | 'short') => {
    if (!amount || Number(amount) <= 0) {
      setMessage('Please enter a valid amount');
      return;
    }

    if (!price || Number(price) <= 0) {
      setMessage('Invalid price');
      return;
    }

    setIsSubmitting(true);
    setMessage('');

    try {
      if (tab === 'Open') {
        const result = await serverOpenPosition(
          defaultPair,
          btnSide,
          leverage,
          Number(amount)
        );

        if (result.success) {
          setMessage(`✓ Position opened! TX: ${result.transactionHash?.slice(0, 10)}...`);
          setAmount('');
          setSliderValue(0);
          await refresh();
        } else {
          setMessage(`✗ ${result.error}`);
        }
      } else {
        // Close position logic
        const position = positions?.find(
          (p) => p.pair === defaultPair && (btnSide === 'long' ? p.side === 'long' : p.side === 'short')
        );

        if (!position) {
          setMessage('No position to close');
          return;
        }

        const result = await serverClosePosition(position.id, 100);

        if (result.success) {
          setMessage(`✓ Position closed! TX: ${result.transactionHash?.slice(0, 10)}...`);
          setAmount('');
          setSliderValue(0);
          await refresh();
        } else {
          setMessage(`✗ ${result.error}`);
        }
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Trade failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0B0E11] text-white border-l border-[#1E2026] custom-scrollbar overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[#1E2026]">
        <h2 className="text-lg font-semibold">{tab} {side === 'long' ? '↑' : '↓'}</h2>
        <button
          onClick={() => setIsTransferModalOpen(true)}
          className="px-3 py-1 text-sm bg-[#1E2329] hover:bg-[#2B3139] rounded border border-[#2B3139] transition"
        >
          Deposit
        </button>
      </div>

      {/* Tab Switch */}
      <div className="flex border-b border-[#1E2026]">
        {['Open', 'Close'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-3 text-sm font-medium transition ${tab === t
                ? 'border-b-2 border-[#3dd2e5] text-[#3dd2e5]'
                : 'text-[#848E9C] hover:text-white'
              }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Mode Switch */}
      <div className="flex gap-2 p-4 border-b border-[#1E2026]">
        {['market', 'limit'].map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`flex-1 py-2 text-sm rounded transition ${mode === m
                ? 'bg-[#627EEA] text-white'
                : 'bg-[#1E2329] text-[#848E9C] hover:bg-[#2B3139]'
              }`}
          >
            {m.charAt(0).toUpperCase() + m.slice(1)}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Current Price */}
        {marketData && (
          <div className="bg-[#1E2329] rounded p-3 border border-[#2B3139]">
            <div className="flex justify-between text-xs text-[#848E9C] mb-1">
              <span>Mark Price</span>
              <span className={marketData.change24h >= 0 ? 'text-[#0ECB81]' : 'text-[#F6465D]'}>
                {marketData.change24h >= 0 ? '+' : ''}{marketData.change24h.toFixed(2)}%
              </span>
            </div>
            <div className="text-2xl font-bold">${price}</div>
          </div>
        )}

        {/* Side Toggle */}
        <div className="flex gap-2">
          {['long', 'short'].map((s) => (
            <button
              key={s}
              onClick={() => setSide(s as 'long' | 'short')}
              className={`flex-1 py-3 rounded font-semibold transition ${side === s
                  ? s === 'long'
                    ? 'bg-[#0ECB81] text-black'
                    : 'bg-[#F6465D] text-white'
                  : 'bg-[#1E2329] text-[#848E9C] border border-[#2B3139]'
                }`}
            >
              {s === 'long' ? '↑ Long' : '↓ Short'}
            </button>
          ))}
        </div>

        {/* Leverage */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-[#848E9C]">Leverage</span>
            <span className="font-semibold">{leverage}x</span>
          </div>
          <input
            type="range"
            min="1"
            max="20"
            value={leverage}
            onChange={(e) => setLeverage(Number(e.target.value))}
            className="w-full accent-[#3dd2e5]"
          />
        </div>

        {/* Amount */}
        <div>
          <label className="text-sm text-[#848E9C] block mb-2">
            {mode === 'market' ? 'Collateral' : 'Size'} (USDT)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full bg-[#1E2329] border border-[#2B3139] rounded px-3 py-2 text-white focus:outline-none focus:border-[#3dd2e5]"
          />
        </div>

        {/* Slider */}
        <div>
          <div className="flex justify-between text-xs text-[#848E9C] mb-2">
            <span>Use % of Balance</span>
            <span>{sliderValue}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={sliderValue}
            onChange={handleSliderChange}
            className="w-full accent-[#3dd2e5]"
          />
        </div>

        {/* Price (for Limit orders) */}
        {mode === 'limit' && (
          <div>
            <label className="text-sm text-[#848E9C] block mb-2">Price</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full bg-[#1E2329] border border-[#2B3139] rounded px-3 py-2 text-white focus:outline-none focus:border-[#3dd2e5]"
            />
          </div>
        )}

        {/* Liquidation Price */}
        {liquidationPrice && (
          <div className="bg-[#F6465D] bg-opacity-10 border border-[#F6465D] rounded p-2">
            <div className="flex justify-between text-xs">
              <span>Liquidation Price</span>
              <span className="font-semibold">${liquidationPrice.toFixed(2)}</span>
            </div>
          </div>
        )}

        {/* TP/SL Toggles */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm text-[#848E9C] cursor-pointer">
            <input type="checkbox" checked={tpEnabled} onChange={(e) => setTpEnabled(e.target.checked)} />
            Take Profit
          </label>
          {tpEnabled && (
            <input
              type="number"
              value={tpValue}
              onChange={(e) => setTpValue(e.target.value)}
              placeholder="TP Price"
              className="w-full bg-[#1E2329] border border-[#2B3139] rounded px-2 py-1 text-sm text-white"
            />
          )}

          <label className="flex items-center gap-2 text-sm text-[#848E9C] cursor-pointer">
            <input type="checkbox" checked={slEnabled} onChange={(e) => setSlEnabled(e.target.checked)} />
            Stop Loss
          </label>
          {slEnabled && (
            <input
              type="number"
              value={slValue}
              onChange={(e) => setSlValue(e.target.value)}
              placeholder="SL Price"
              className="w-full bg-[#1E2329] border border-[#2B3139] rounded px-2 py-1 text-sm text-white"
            />
          )}
        </div>

        {/* Message */}
        {message && (
          <div
            className={`text-sm p-2 rounded text-center ${message.includes('✓') ? 'bg-[#0ECB81] bg-opacity-20 text-[#0ECB81]' : 'bg-[#F6465D] bg-opacity-20 text-[#F6465D]'
              }`}
          >
            {message}
          </div>
        )}

        {/* Account Info */}
        {accountInfo && (
          <div className="bg-[#1E2329] rounded p-3 border border-[#2B3139] space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#848E9C]">Balance</span>
              <span className="font-semibold">${accountInfo.balance?.toFixed(2) || '0.00'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#848E9C]">Available</span>
              <span className="font-semibold">${accountInfo.available?.toFixed(2) || '0.00'}</span>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="p-4 border-t border-[#1E2026] space-y-2">
        {tab === 'Open' ? (
          <>
            <button
              onClick={() => handleOrder('long')}
              disabled={isSubmitting || loading}
              className="w-full bg-[#0ECB81] text-black py-3 rounded font-semibold hover:bg-opacity-90 disabled:opacity-50 transition"
            >
              {isSubmitting ? 'Processing...' : 'Open Long'}
            </button>
            <button
              onClick={() => handleOrder('short')}
              disabled={isSubmitting || loading}
              className="w-full bg-[#F6465D] text-white py-3 rounded font-semibold hover:bg-opacity-90 disabled:opacity-50 transition"
            >
              {isSubmitting ? 'Processing...' : 'Open Short'}
            </button>
          </>
        ) : (
          <button
            onClick={() => handleOrder(side as 'long' | 'short')}
            disabled={isSubmitting || loading}
            className="w-full bg-[#F7931A] text-white py-3 rounded font-semibold hover:bg-opacity-90 disabled:opacity-50 transition"
          >
            {isSubmitting ? 'Processing...' : 'Close Position'}
          </button>
        )}
      </div>

      {/* Transfer Modal */}
      {isTransferModalOpen && <FundsTransferModal onClose={() => setIsTransferModalOpen(false)} />}
    </div>
  );
}
