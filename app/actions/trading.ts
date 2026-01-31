/**
 * Server Actions for Xyra Trading Operations
 * These run securely on the server with private key access
 */
'use server';

import {
  openPosition,
  closePosition,
  placeLimitOrder,
  cancelOrder,
  getLiquidationPrice,
} from '@/lib/xyra-client';

// Use server-only environment variables (without NEXT_PUBLIC_)
const USER_ADDRESS = process.env.XYRA_USER_ADDRESS;
const APTOS_PRIVATE_KEY = process.env.XYRA_APTOS_PRIVATE_KEY;

interface TradeResult {
  success: boolean;
  transactionHash?: string;
  error?: string;
  data?: any;
}

/**
 * Server action to open a position
 */
export async function serverOpenPosition(
  pair: string,
  side: 'long' | 'short',
  leverage: number,
  collateral: number,
  slippage?: number
): Promise<TradeResult> {
  if (!USER_ADDRESS || !APTOS_PRIVATE_KEY) {
    return {
      success: false,
      error: 'Trading credentials not configured',
    };
  }

  try {
    const result = await openPosition(USER_ADDRESS, pair, side, leverage, collateral, slippage);
    return {
      success: true,
      transactionHash: result.tx_hash,
      data: result,
    };
  } catch (error) {
    console.error('[serverOpenPosition]', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to open position',
    };
  }
}

/**
 * Server action to close a position
 */
export async function serverClosePosition(
  positionId: string,
  closePercentage = 100
): Promise<TradeResult> {
  if (!USER_ADDRESS) {
    return {
      success: false,
      error: 'Trading credentials not configured',
    };
  }

  try {
    const result = await closePosition(USER_ADDRESS, positionId, closePercentage);
    return {
      success: true,
      transactionHash: result.tx_hash,
      data: result,
    };
  } catch (error) {
    console.error('[serverClosePosition]', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to close position',
    };
  }
}

/**
 * Server action to place a limit order
 */
export async function serverPlaceLimitOrder(
  pair: string,
  side: 'buy' | 'sell',
  price: number,
  quantity: number
): Promise<TradeResult> {
  if (!USER_ADDRESS) {
    return {
      success: false,
      error: 'Trading credentials not configured',
    };
  }

  try {
    const result = await placeLimitOrder(USER_ADDRESS, pair, side, price, quantity);
    return {
      success: true,
      transactionHash: result.tx_hash,
      data: result,
    };
  } catch (error) {
    console.error('[serverPlaceLimitOrder]', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to place order',
    };
  }
}

/**
 * Server action to cancel an order
 */
export async function serverCancelOrder(orderId: string): Promise<TradeResult> {
  if (!USER_ADDRESS) {
    return {
      success: false,
      error: 'Trading credentials not configured',
    };
  }

  try {
    const result = await cancelOrder(USER_ADDRESS, orderId);
    return {
      success: true,
      transactionHash: result.tx_hash,
      data: result,
    };
  } catch (error) {
    console.error('[serverCancelOrder]', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to cancel order',
    };
  }
}

/**
 * Server action to calculate liquidation price
 */
export async function serverGetLiquidationPrice(
  pair: string,
  side: 'long' | 'short',
  leverage: number,
  collateral: number
): Promise<TradeResult> {
  if (!USER_ADDRESS) {
    return {
      success: false,
      error: 'Trading credentials not configured',
    };
  }

  try {
    const result = await getLiquidationPrice(USER_ADDRESS, pair, side, leverage, collateral);
    return {
      success: true,
      data: result,
    };
  } catch (error) {
    console.error('[serverGetLiquidationPrice]', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to calculate liquidation price',
    };
  }
}
