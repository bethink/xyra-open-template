'use client';

import { useState } from 'react';
import {
  serverOpenPosition,
  serverClosePosition,
  serverPlaceLimitOrder,
  serverCancelOrder,
  serverGetLiquidationPrice,
} from '@/app/actions/trading';

interface TradeOptions {
  pair: string;
  side: 'long' | 'short';
  leverage: number;
  collateral: number;
  slippage?: number;
}

interface UseTradingReturn {
  openPosition: (options: TradeOptions) => Promise<any>;
  closePosition: (positionId: string, percentage?: number) => Promise<any>;
  placeLimitOrder: (pair: string, side: 'buy' | 'sell', price: number, quantity: number) => Promise<any>;
  cancelOrder: (orderId: string) => Promise<any>;
  getLiquidationPrice: (options: Omit<TradeOptions, 'slippage'>) => Promise<any>;
  loading: boolean;
  error: Error | null;
}

export function useTrading(): UseTradingReturn {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const openPosition = async (options: TradeOptions) => {
    setLoading(true);
    setError(null);
    try {
      const result = await serverOpenPosition(
        options.pair,
        options.side,
        options.leverage,
        options.collateral,
        options.slippage
      );
      if (!result.success) {
        throw new Error(result.error);
      }
      return result;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Unknown error');
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const closePosition = async (positionId: string, percentage = 100) => {
    setLoading(true);
    setError(null);
    try {
      const result = await serverClosePosition(positionId, percentage);
      if (!result.success) {
        throw new Error(result.error);
      }
      return result;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Unknown error');
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const placeLimitOrder = async (pair: string, side: 'buy' | 'sell', price: number, quantity: number) => {
    setLoading(true);
    setError(null);
    try {
      const result = await serverPlaceLimitOrder(pair, side, price, quantity);
      if (!result.success) {
        throw new Error(result.error);
      }
      return result;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Unknown error');
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const cancelOrder = async (orderId: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await serverCancelOrder(orderId);
      if (!result.success) {
        throw new Error(result.error);
      }
      return result;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Unknown error');
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getLiquidationPrice = async (options: Omit<TradeOptions, 'slippage'>) => {
    setLoading(true);
    setError(null);
    try {
      const result = await serverGetLiquidationPrice(
        options.pair,
        options.side,
        options.leverage,
        options.collateral
      );
      if (!result.success) {
        throw new Error(result.error);
      }
      return result;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Unknown error');
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    openPosition,
    closePosition,
    placeLimitOrder,
    cancelOrder,
    getLiquidationPrice,
    loading,
    error,
  };
}
