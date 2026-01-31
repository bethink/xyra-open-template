/**
 * Exchange API Mock Data
 * Provides static data for the perpetual futures exchange
 */

export const MOCK_MARKET_DATA = {
  BTC: {
    symbol: 'BTC-PERP',
    price: '88,939.00',
    change: '-1.22%',
    isNegative: true,
    volume: '145,744.29',
    funding: '0.000236%',
    nextFunding: '37:55',
    color: '#F7931A',
  },
  ETH: {
    symbol: 'ETH-PERP',
    price: '2,917.40',
    change: '-2.47%',
    isNegative: true,
    volume: '93,248.48',
    funding: '0.000156%',
    nextFunding: '37:45',
    color: '#627EEA',
  },
  SOL: {
    symbol: 'SOL-PERP',
    price: '127.01',
    change: '-1.71%',
    isNegative: true,
    volume: '13,263.01',
    funding: '0.000089%',
    nextFunding: '37:35',
    color: '#14F195',
  },
  APT: {
    symbol: 'APT-PERP',
    price: '1.57',
    change: '-0.19%',
    isNegative: true,
    volume: '283,804.81',
    funding: '0.000124%',
    nextFunding: '37:25',
    color: '#FFFFFF',
  },
};

export const MOCK_ORDERBOOK = {
  asks: [
    { price: '90,315', size: '0.01686', sum: '0.34485', relativeSize: 90 },
    { price: '90,228', size: '0.01500', sum: '0.32799', relativeSize: 85 },
    { price: '90,141', size: '0.01314', sum: '0.31299', relativeSize: 80 },
    { price: '90,053', size: '0.01127', sum: '0.29985', relativeSize: 75 },
    { price: '89,966', size: '0.00940', sum: '0.28858', relativeSize: 70 },
  ],
  bids: [
    { price: '87,353', size: '0.02039', sum: '0.32498', relativeSize: 90 },
    { price: '86,694', size: '0.00115', sum: '0.32613', relativeSize: 85 },
    { price: '86,651', size: '0.00115', sum: '0.32728', relativeSize: 80 },
    { price: '86,607', size: '0.00173', sum: '0.32901', relativeSize: 75 },
    { price: '85,244', size: '0.00198', sum: '0.33099', relativeSize: 70 },
  ],
  spread: { bid: '87,534', ask: '87,538', percentage: '0.04%' },
};

export const MOCK_POSITIONS = [
  {
    symbol: 'BTC',
    side: 'long',
    size: '0.5 BTC',
    value: '44,469.50 USDT',
    entryPrice: '88,939.00',
    liqPrice: '82,103.20',
    margin: '2,223.48 USDT',
    leverage: '20x',
    pnl: '+1,234.56 USDT',
    pnlPercent: '+5.54%',
  },
  {
    symbol: 'ETH',
    side: 'short',
    size: '5.0 ETH',
    value: '14,587.00 USDT',
    entryPrice: '2,917.40',
    liqPrice: '3,209.14',
    margin: '729.35 USDT',
    leverage: '20x',
    pnl: '-234.12 USDT',
    pnlPercent: '-1.60%',
  },
];

export const MOCK_TRADES = [
  { price: '87,561', size: '0.00114', time: '22:52:14', side: 'buy' },
  { price: '87,552', size: '0.00114', time: '22:52:14', side: 'buy' },
  { price: '87,543', size: '0.00171', time: '22:52:14', side: 'buy' },
  { price: '87,575', size: '0.00228', time: '22:52:07', side: 'sell' },
  { price: '87,579', size: '0.00114', time: '22:52:07', side: 'buy' },
];

export const MOCK_ACCOUNT = {
  walletBalance: '25,000.00 USDT',
  profileBalance: '8,500.00 USDT',
  availableToTrade: '6,276.52 USDT',
  unrealizedPnL: '+1,000.44 USDT',
  totalEquity: '9,500.44 USDT',
};
