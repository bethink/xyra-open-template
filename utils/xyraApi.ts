/**
 * Xyra API Compatibility Layer
 * Re-exports xyra-client functions for backward compatibility
 */

import { xyraClient } from '@/lib/xyra-client';

// Re-export all functions from xyraClient
export const placeOrder = async (params: any) => {
  return xyraClient.placeOrder(params);
};

export const getWalletBalance = async (address: string) => {
  return xyraClient.getWalletBalance(address);
};

export const getProfileBalance = async () => {
  return xyraClient.getProfileBalance();
};

export const getPositions = async (userAddress?: string) => {
  return xyraClient.getPositions(userAddress);
};

export const getMarketInfo = async (symbol: string) => {
  return xyraClient.getMarketInfo(symbol);
};

export const getOpenOrders = async (userAddress?: string) => {
  return xyraClient.getOpenOrders(userAddress);
};

export const getOrderHistory = async (userAddress?: string, limit?: number) => {
  return xyraClient.getOrderHistory(userAddress, limit);
};

export const getTradeHistory = async (userAddress?: string, limit?: number) => {
  return xyraClient.getTradeHistory(userAddress, limit);
};

export const getFills = async (userAddress?: string, limit?: number) => {
  return xyraClient.getFills(userAddress, limit);
};

export const getMarketSymbol = async (market: string) => {
  return xyraClient.getMarketSymbol(market);
};

export const closePosition = async (params: any) => {
  return xyraClient.closePosition(params);
};

export const cancelOrder = async (orderId: string) => {
  return xyraClient.cancelOrder(orderId);
};

export default xyraClient;
