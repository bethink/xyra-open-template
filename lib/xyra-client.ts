/**
 * Xyra Labs API Client
 * Handles all communication with the Xyra perpetual futures trading API
 * IMPORTANT: This file is server-only. Never import on client.
 */

// Use server-only environment variables (without NEXT_PUBLIC_)
const API_BASE_URL = process.env.XYRA_API_BASE_URL || 'https://perps-tradeapi.kana.trade';
const API_KEY = process.env.XYRA_API_KEY;
const USER_ADDRESS = process.env.XYRA_USER_ADDRESS;
const APTOS_PRIVATE_KEY = process.env.XYRA_APTOS_PRIVATE_KEY;

interface XyraRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers?: Record<string, string>;
  body?: unknown;
}

/**
 * Make authenticated requests to Xyra API
 */
async function makeXyraRequest(
  endpoint: string,
  options: XyraRequestOptions = {}
) {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-API-Key': API_KEY || '',
    ...options.headers,
  };

  try {
    const response = await fetch(url, {
      method: options.method || 'GET',
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Xyra API Error: ${response.status} - ${JSON.stringify(errorData)}`);
    }

    return await response.json();
  } catch (error) {
    console.error('[Xyra API]', error);
    throw error;
  }
}

/**
 * Get market data for a trading pair
 */
export async function getMarketData(pair: string) {
  return makeXyraRequest(`/markets/${pair}`);
}

/**
 * Get all available trading pairs
 */
export async function getAvailablePairs() {
  return makeXyraRequest('/markets');
}

/**
 * Get order book for a trading pair
 */
export async function getOrderBook(pair: string) {
  return makeXyraRequest(`/orderbook/${pair}`);
}

/**
 * Get user positions
 */
export async function getUserPositions(userAddress: string) {
  return makeXyraRequest(`/positions/${userAddress}`);
}

/**
 * Get user orders
 */
export async function getUserOrders(userAddress: string) {
  return makeXyraRequest(`/orders/${userAddress}`);
}

/**
 * Get recent trades
 */
export async function getRecentTrades(pair: string, limit = 50) {
  return makeXyraRequest(`/trades/${pair}?limit=${limit}`);
}

/**
 * Open a new position
 */
export async function openPosition(
  userAddress: string,
  pair: string,
  side: 'long' | 'short',
  leverage: number,
  collateral: number,
  slippage: number = 0.5
) {
  return makeXyraRequest('/positions/open', {
    method: 'POST',
    body: {
      user_address: userAddress,
      pair,
      side,
      leverage,
      collateral,
      slippage,
    },
  });
}

/**
 * Close a position
 */
export async function closePosition(
  userAddress: string,
  positionId: string,
  closePercentage: number = 100
) {
  return makeXyraRequest('/positions/close', {
    method: 'POST',
    body: {
      user_address: userAddress,
      position_id: positionId,
      close_percentage: closePercentage,
    },
  });
}

/**
 * Place a limit order
 */
export async function placeLimitOrder(
  userAddress: string,
  pair: string,
  side: 'buy' | 'sell',
  price: number,
  quantity: number
) {
  return makeXyraRequest('/orders/limit', {
    method: 'POST',
    body: {
      user_address: userAddress,
      pair,
      side,
      price,
      quantity,
    },
  });
}

/**
 * Cancel an order
 */
export async function cancelOrder(userAddress: string, orderId: string) {
  return makeXyraRequest('/orders/cancel', {
    method: 'POST',
    body: {
      user_address: userAddress,
      order_id: orderId,
    },
  });
}

/**
 * Get account balance and stats
 */
export async function getAccountInfo(userAddress: string) {
  return makeXyraRequest(`/account/${userAddress}`);
}

/**
 * Get funding rates
 */
export async function getFundingRates() {
  return makeXyraRequest('/funding-rates');
}

/**
 * Get liquidation price for a position
 */
export async function getLiquidationPrice(
  userAddress: string,
  pair: string,
  side: 'long' | 'short',
  leverage: number,
  collateral: number
) {
  return makeXyraRequest(`/liquidation-price`, {
    method: 'POST',
    body: {
      user_address: userAddress,
      pair,
      side,
      leverage,
      collateral,
    },
  });
}

/**
 * Get positions for a user
 */
export async function getPositions(userAddress: string) {
  return makeXyraRequest(`/positions/${userAddress}`);
}

/**
 * Get open orders for a user
 */
export async function getOpenOrders(userAddress: string) {
  return makeXyraRequest(`/orders/open/${userAddress}`);
}

/**
 * Get order history for a user
 */
export async function getOrderHistory(userAddress: string) {
  return makeXyraRequest(`/orders/history/${userAddress}`);
}

/**
 * Get trade history for a user
 */
export async function getTradeHistory(userAddress: string) {
  return makeXyraRequest(`/trades/history/${userAddress}`);
}

/**
 * Get fills for a user
 */
export async function getFills(userAddress: string) {
  return makeXyraRequest(`/fills/${userAddress}`);
}

/**
 * Get market information
 */
export async function getMarketInfo(pair: string) {
  return makeXyraRequest(`/markets/info/${pair}`);
}

/**
 * Get wallet balance
 */
export async function getWalletBalance(userAddress: string) {
  return makeXyraRequest(`/wallet/balance/${userAddress}`);
}

/**
 * Get profile balance
 */
export async function getProfileBalance(userAddress: string) {
  return makeXyraRequest(`/profile/balance/${userAddress}`);
}

/**
 * Get market symbol
 */
export async function getMarketSymbol(pair: string) {
  return makeXyraRequest(`/markets/symbol/${pair}`);
}

/**
 * Place an order
 */
export async function placeOrder(
  userAddress: string,
  pair: string,
  side: 'buy' | 'sell',
  price: number,
  quantity: number
) {
  return makeXyraRequest('/orders/place', {
    method: 'POST',
    body: {
      user_address: userAddress,
      pair,
      side,
      price,
      quantity,
    },
  });
}

/**
 * Export all functions as a named object for compatibility
 */
export const xyraClient = {
  getMarketData,
  getAvailablePairs,
  getAccountInfo,
  getPositions,
  getOpenOrders,
  getOrderHistory,
  getTradeHistory,
  getFills,
  getMarketInfo,
  getWalletBalance,
  getProfileBalance,
  getMarketSymbol,
  openPosition,
  closePosition,
  placeLimitOrder,
  cancelOrder,
  placeOrder,
  getLiquidationPrice,
};

export default xyraClient;
