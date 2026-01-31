/**
 * Hook for managing Xyra market data with client-side caching
 */
'use client';

import { useEffect, useState } from 'react';
import {
  getMarketData,
  getOrderBook,
  getUserPositions,
  getUserOrders,
  getAccountInfo,
  getFundingRates,
} from '@/lib/xyra-client';

interface MarketData {
  pair: string;
  currentPrice: number;
  change24h: number;
  volume24h: number;
  high24h: number;
  low24h: number;
  fundingRate: number;
  markPrice: number;
  indexPrice: number;
}

interface OrderBookEntry {
  price: number;
  quantity: number;
}

interface OrderBook {
  bids: OrderBookEntry[];
  asks: OrderBookEntry[];
  timestamp: number;
}

interface UseMarketDataReturn {
  marketData: MarketData | null;
  orderBook: OrderBook | null;
  positions: any[] | null;
  orders: any[] | null;
  accountInfo: any | null;
  fundingRates: any[] | null;
  loading: boolean;
  error: Error | null;
  refresh: () => Promise<void>;
}

export function useMarketData(
  pair: string,
  userAddress: string | null,
  autoRefresh = true
): UseMarketDataReturn {
  const [marketData, setMarketData] = useState<MarketData | null>(null);
  const [orderBook, setOrderBook] = useState<OrderBook | null>(null);
  const [positions, setPositions] = useState<any[] | null>(null);
  const [orders, setOrders] = useState<any[] | null>(null);
  const [accountInfo, setAccountInfo] = useState<any | null>(null);
  const [fundingRates, setFundingRates] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const refresh = async () => {
    setLoading(true);
    setError(null);

    try {
      // Fetch market data
      const marketDataResponse = await getMarketData(pair);
      setMarketData(marketDataResponse);

      // Fetch order book
      const orderBookResponse = await getOrderBook(pair);
      setOrderBook(orderBookResponse);

      // Fetch funding rates
      const fundingRatesResponse = await getFundingRates();
      setFundingRates(fundingRatesResponse);

      // Fetch user-specific data if address provided
      if (userAddress) {
        const [positionsResponse, ordersResponse, accountInfoResponse] = await Promise.all([
          getUserPositions(userAddress),
          getUserOrders(userAddress),
          getAccountInfo(userAddress),
        ]);

        setPositions(positionsResponse);
        setOrders(ordersResponse);
        setAccountInfo(accountInfoResponse);
      }
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error occurred'));
      console.error('[useMarketData] Error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch
    refresh();

    // Auto-refresh every 10 seconds if enabled
    if (!autoRefresh) return;

    const interval = setInterval(refresh, 10000);
    return () => clearInterval(interval);
  }, [pair, userAddress, autoRefresh]);

  return {
    marketData,
    orderBook,
    positions,
    orders,
    accountInfo,
    fundingRates,
    loading,
    error,
    refresh,
  };
}
