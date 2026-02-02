/**
 * Xyra API Layer
 * Provides functions to interact with the Xyra Exchange API
 */

import axios from 'axios';

const API_KEY = process.env.NEXT_PUBLIC_XYRA_API_KEY || '8fa66849c2314645341f9ff91f9f199ca1db5de9797ca164cff418c5e5fe3837';
const USER_ADDRESS = process.env.NEXT_PUBLIC_XYRA_USER_ADDRESS || '0x5433fda6bbc1f99d6886a3c615c876184fd2ae88b868aaf3a48b540395facbd1';
const BASE_URL = process.env.NEXT_PUBLIC_XYRA_API_BASE_URL || 'https://perps-tradeapi.kana.trade';

// Market Constants for Mainnet
export const MARKETS = {
  BTC: {
    id: 15,
    baseDecimals: 8,
    lotSizeMultiplier: 1000,
    pricePrecision: 0
  },
  ETH: {
    id: 16,
    baseDecimals: 8,
    lotSizeMultiplier: 10000,
    pricePrecision: 1
  },
  APT: {
    id: 14,
    baseDecimals: 8,
    lotSizeMultiplier: 100000,
    pricePrecision: 3
  },
  SOL: {
    id: 31,
    baseDecimals: 8,
    lotSizeMultiplier: 100000,
    pricePrecision: 2
  }
};

/**
 * Helper to get symbol from market ID
 */
export const getMarketSymbol = (marketId: number | string): string => {
  const market = Object.values(MARKETS).find(m => m.id === Number(marketId));
  return market ? Object.keys(MARKETS).find(key => MARKETS[key as keyof typeof MARKETS].id === Number(marketId)) || 'Unknown' : 'Unknown';
};

/**
 * Fetches the wallet account balance
 */
export const getWalletBalance = async (address?: string) => {
  try {
    const url = `${BASE_URL}/getWalletAccountBalance`;
    const params = {
      userAddress: address || USER_ADDRESS
    };

    const response = await axios.get(url, {
      params,
      headers: {
        'x-api-key': API_KEY
      }
    });

    if (!response.data || !response.data.success) {
      console.error("Fetch Balance Error:", response.data);
      throw new Error(response.data?.message || 'Failed to fetch balance');
    }

    return response.data.data;
  } catch (error) {
    console.error("Get Wallet Balance failed:", error);
    throw error;
  }
};

/**
 * Fetches the specific profile (trading) balance
 */
export const getProfileBalance = async (address?: string) => {
  try {
    const profileAddress = address || USER_ADDRESS;
    if (!profileAddress) throw new Error("Profile address is required");

    const url = `${BASE_URL}/getProfileBalanceSnapshot`;
    const params = {
      userAddress: profileAddress
    };

    const response = await axios.get(url, {
      params,
      headers: {
        'x-api-key': API_KEY
      }
    });

    if (!response.data || !response.data.success) {
      console.error("Fetch Profile Balance Error:", response.data);
      throw new Error(response.data?.message || 'Failed to fetch profile balance');
    }

    return response.data.data;
  } catch (error) {
    console.error("Get Profile Balance failed:", error);
    throw error;
  }
};

/**
 * Fetches the Profile Address for the current User Address
 */
export const getProfileAddress = async () => {
  try {
    const url = `${BASE_URL}/getProfileAddress`;
    const params = {
      userAddress: USER_ADDRESS
    };

    const response = await axios.get(url, {
      params,
      headers: {
        'x-api-key': API_KEY
      }
    });

    if (!response.data || !response.data.success) {
      console.error("Fetch Profile Address Error:", response.data);
      throw new Error(response.data?.message || 'Failed to fetch profile address');
    }

    return response.data.data;
  } catch (error) {
    console.error("Get Profile Address failed:", error);
    throw error;
  }
};

/**
 * Fetches open positions
 */
export const getPositions = async (address?: string) => {
  try {
    const url = `${BASE_URL}/getPositions`;
    const params = { userAddress: address || USER_ADDRESS };
    const response = await axios.get(url, {
      params,
      headers: { 'x-api-key': API_KEY }
    });
    return response.data.data || [];
  } catch (error) {
    console.error("Get Positions failed:", error);
    return [];
  }
};

/**
 * Fetches open orders
 */
export const getOpenOrders = async (address?: string) => {
  try {
    const url = `${BASE_URL}/getOpenOrdersFromContract`;
    const params = { userAddress: address || USER_ADDRESS };
    const response = await axios.get(url, {
      params,
      headers: { 'x-api-key': API_KEY }
    });
    return response.data.data || [];
  } catch (error) {
    console.error("Get Open Orders failed:", error);
    return [];
  }
};

/**
 * Fetches order history
 */
export const getOrderHistory = async (address?: string, limit?: number) => {
  try {
    const url = `${BASE_URL}/getOrderHistory`;
    const params = { userAddress: address || USER_ADDRESS };
    const response = await axios.get(url, {
      params,
      headers: { 'x-api-key': API_KEY }
    });
    return response.data.data || [];
  } catch (error) {
    console.error("Get Order History failed:", error);
    return [];
  }
};

/**
 * Fetches trade history
 */
export const getTradeHistory = async (address?: string, limit?: number) => {
  try {
    const url = `${BASE_URL}/getTradeHistory`;
    const params = { userAddress: address || USER_ADDRESS };
    const response = await axios.get(url, {
      params,
      headers: { 'x-api-key': API_KEY }
    });
    return response.data.data || [];
  } catch (error) {
    console.error("Get Trade History failed:", error);
    return [];
  }
};

/**
 * Fetches fills (often used for funding/fills history)
 */
export const getFills = async (address?: string, limit?: number) => {
  try {
    // Need to provide a time range. For now, default to last 30 days.
    const to = new Date().toISOString();
    const from = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();

    const url = `${BASE_URL}/getFills`;
    const params = {
      marketId: MARKETS.BTC.id,
      address: address || USER_ADDRESS,
      from,
      to
    };
    const response = await axios.get(url, {
      params,
      headers: { 'x-api-key': API_KEY }
    });
    return response.data.data || [];
  } catch (error) {
    console.error("Get Fills failed:", error);
    return [];
  }
};

/**
 * Fetches market information
 */
export const getMarketInfo = async (marketId: number | string) => {
  try {
    const url = `${BASE_URL}/getMarketInfo`;
    const params = { marketId };
    const response = await axios.get(url, {
      params,
      headers: { 'x-api-key': API_KEY }
    });

    if (response.data && response.data.success && response.data.data && response.data.data.length > 0) {
      return response.data.data[0];
    }
    return null;
  } catch (error) {
    console.error("Get Market Info failed:", error);
    return null;
  }
};

/**
 * Places an order (placeholder - can be implemented later)
 */
export const placeOrder = async (params: any) => {
  console.warn("placeOrder not yet implemented in this API layer");
  return { success: false, message: "Not implemented" };
};

/**
 * Closes a position (placeholder)
 */
export const closePosition = async (params: any) => {
  console.warn("closePosition not yet implemented");
  return { success: false, message: "Not implemented" };
};

/**
 * Cancels an order (placeholder)
 */
export const cancelOrder = async (orderId: string) => {
  console.warn("cancelOrder not yet implemented");
  return { success: false, message: "Not implemented" };
};
