# Xyra Labs Perpetual Futures Exchange - Next.js Integration

A ultra-refined, responsive decentralized perpetual futures exchange built with Next.js 16, Tailwind CSS, and integrated with Xyra Labs API.

## Features

- **Real-time Market Data**: Live price feeds and market statistics via Xyra API
- **Order Management**: Market and limit orders with liquidation protection
- **Position Tracking**: Open positions with P&L calculations
- **Responsive Design**: Mobile-first, tablet-optimized, and desktop layouts
- **Centralized Design Tokens**: All colors, sizes, and spacing managed via CSS variables
- **Server Actions**: Secure trading operations with private key management
- **Account Management**: Real-time balance and available funds tracking

## Environment Variables

Add these to your Vercel project settings:

```
NEXT_PUBLIC_XYRA_API_KEY=your_api_key_here
NEXT_PUBLIC_XYRA_USER_ADDRESS=your_wallet_address
NEXT_PUBLIC_XYRA_APTOS_PRIVATE_KEY=your_private_key
NEXT_PUBLIC_XYRA_API_BASE_URL=https://perps-tradeapi.kana.trade
```

## Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Main exchange page
│   ├── actions/
│   │   └── trading.ts          # Server actions for trades
│   └── globals.css             # Design tokens & theme
├── components/
│   ├── exchange/
│   │   ├── Header.tsx          # Navigation header
│   │   ├── TickerBar.tsx       # Market pair selector
│   │   ├── ChartSection.tsx    # Price chart
│   │   ├── OrderBook.tsx       # Order depth
│   │   ├── TradeForm.tsx       # Original trade form
│   │   ├── TradeFormIntegrated.tsx  # API-integrated form
│   │   ├── PositionsPanel.tsx  # Positions & history
│   │   └── ResponsiveExchange.tsx   # Layout wrapper
│   ├── mobile/
│   │   └── MobileMenuDrawer.tsx    # Mobile navigation
│   └── ui/                     # Shadcn UI components
├── hooks/
│   ├── useMarketData.ts        # Market data fetching
│   └── useTrading.ts           # Trading operations
├── lib/
│   ├── xyra-client.ts          # API client
│   └── exchange-data.ts        # Mock data utilities
└── package.json
```

## Key Components & Hooks

### `useMarketData` Hook
Fetches and caches market data with auto-refresh.

```tsx
const { marketData, orderBook, positions, accountInfo, loading, refresh } = 
  useMarketData('BTC-PERP', userAddress);
```

### `useTrading` Hook
Wrapper for trading server actions.

```tsx
const { openPosition, closePosition, getLiquidationPrice, loading } = useTrading();

await openPosition({
  pair: 'BTC-PERP',
  side: 'long',
  leverage: 5,
  collateral: 100
});
```

### Server Actions (`app/actions/trading.ts`)
Secure trading operations that run on the server with private key access:

- `serverOpenPosition()` - Open a leveraged position
- `serverClosePosition()` - Close an open position
- `serverPlaceLimitOrder()` - Place a limit order
- `serverCancelOrder()` - Cancel an order
- `serverGetLiquidationPrice()` - Calculate liquidation price

## Design System

All design values are centralized in `/app/globals.css`:

### Colors
- **Primary Background**: `#0B0E11`
- **Secondary Background**: `#1E2329`
- **Border**: `#1E2026`, `#2B3139`
- **Text**: `#FFFFFF`, `#848E9C`, `#5E6673`
- **Accents**: Cyan `#3dd2e5`, Green `#0ECB81`, Red `#F6465D`, Orange `#F7931A`

### Sizes (rem-based)
- Spacing: xs (0.25), sm (0.5), md (1), lg (1.5), xl (2), 2xl (2.5)
- Radius: sm (0.375), md (0.5), lg (0.75), xl (1)
- Typography: xs-xl (0.625rem to 1.25rem)

### Component Heights
- Header: 3.125rem
- Ticker: 3.125rem
- Chart: 38.25rem
- OrderBook: 29.35rem
- Positions: 18.75rem

## Responsive Breakpoints

- **Mobile**: Stack layout, drawer-based forms
- **Tablet** (md): Hides OrderBook, full-width chart
- **Desktop** (lg): 65% chart + 35% OrderBook
- **Extra-wide** (xl): Adds 20% trade panel on right

## API Integration

### Market Data Endpoints
```ts
getMarketData(pair)          // Single market
getAvailablePairs()           // All markets
getOrderBook(pair)            // Order depth
getRecentTrades(pair, limit)  // Trade history
getFundingRates()             // Funding rates
```

### Account Endpoints
```ts
getAccountInfo(userAddress)   // Balance & stats
getUserPositions(userAddress) // Open positions
getUserOrders(userAddress)    // Pending orders
```

### Trading Endpoints
```ts
openPosition(...)             // Market or leveraged
closePosition(...)            // Close position
placeLimitOrder(...)          // Limit order
cancelOrder(...)              // Cancel order
getLiquidationPrice(...)      // Calculate liquidation
```

## Development

### Install Dependencies
```bash
npm install
# or use shadcn CLI for component installation
npx shadcn-ui@latest add button input select
```

### Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production
```bash
npm run build
npm start
```

## Deployment

### Deploy to Vercel

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel project settings
3. Deploy with `git push`

```bash
vercel deploy
```

## API Error Handling

All API calls include error handling:

```tsx
try {
  const result = await openPosition({...});
  if (!result.success) {
    console.error(result.error);
  }
} catch (error) {
  console.error('Trade failed:', error);
}
```

## Security Considerations

- Private keys stored securely as environment variables
- All trading operations run on server (never expose keys to client)
- API calls use authentication headers
- Input validation on all form submissions
- CORS-safe API integration

## Performance Optimizations

- Market data auto-refreshes every 10 seconds
- Component-level lazy loading for modals
- CSS variables for instant theme switching
- Optimized scrollbars and custom scroll behaviors
- Efficient state management with hooks

## Troubleshooting

### API Connection Issues
1. Verify environment variables are set in Vercel
2. Check API base URL matches Xyra endpoint
3. Ensure API key has required permissions

### UI Not Responsive
1. Check viewport meta tag in layout.tsx
2. Verify Tailwind CSS is importing globals.css
3. Clear browser cache and rebuild

### Market Data Not Loading
1. Check network tab for API errors
2. Verify user address is valid
3. Try refreshing the page

## License

MIT

## Support

For issues or questions:
- Check Xyra Labs documentation: https://docs.xyralabs.com
- Visit our GitHub: [repository-link]
- Open an issue on GitHub
# xyra-open-template
