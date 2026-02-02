'use client';

import { ArrowLeftRight, Info, Download, Upload } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import FundsTransferModal from './FundsTransferModal';
import { getMarketInfo, getWalletBalance, getProfileBalance, getPositions, placeOrder } from '@/utils/xyraApi';

export default function TradeForm() {
    const [mode, setMode] = useState('market'); // market | limit
    const [leverage, setLeverage] = useState(1);
    const [maxLeverage, setMaxLeverage] = useState(20); // Default to 20, update from API
    const [amount, setAmount] = useState('');
    const [price, setPrice] = useState('1.45');
    const [marginType, setMarginType] = useState('Isolated');
    const [tab, setTab] = useState('Open'); // Open | Close
    const [sliderValue, setSliderValue] = useState(0);
    const [tpSlEnabled, setTpSlEnabled] = useState(false);
    const [tpSlSide, setTpSlSide] = useState('long');
    const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
    const [transferTab, setTransferTab] = useState('deposit');
    // amountCurrency managed by tab effect now
    const [amountCurrency, setAmountCurrency] = useState('USDT');
    const [tpValue, setTpValue] = useState('');
    const [slValue, setSlValue] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [walletBalance, setWalletBalance] = useState(0);
    const [profileBalance, setProfileBalance] = useState(0);
    const [positions, setPositions] = useState([]);

    // --- Effects ---

    // 1. Fetch Data on Mount
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            // Get Market Info (APT ID 14)
            const mInfo = await getMarketInfo(14);
            console.log("Fetched Market Info:", mInfo);
            if (mInfo) {
                if (mInfo.max_leverage) {
                    setMaxLeverage(Number(mInfo.max_leverage));
                }
            }

            // Get Balances
            const wBal = await getWalletBalance();
            setWalletBalance(wBal);

            const userAddress = process.env.NEXT_PUBLIC_XYRA_USER_ADDRESS || '0x5433fda6bbc1f99d6886a3c615c876184fd2ae88b868aaf3a48b540395facbd1';
            if (userAddress) {
                const pBal = await getProfileBalance(userAddress);
                console.log("Profile Balance", pBal);
                setProfileBalance(pBal);

                // Get Positions (for Close validation)
                const currentPositions = await getPositions(userAddress);
                setPositions(currentPositions || []);
            }
        } catch (error) {
            console.error("Failed to fetch data", error);
        }
    };

    // 2. Tab Change Logic: Set Default Currency but allow toggle
    useEffect(() => {
        if (tab === 'Open') {
            setAmountCurrency('USDT'); // Default Margin
        } else {
            setAmountCurrency('APT'); // Default Position Size
        }
        setAmount(''); // Reset amount on tab switch
    }, [tab]);

    // 3. Slider Logic (Percentage of Max Available)
    useEffect(() => {
        if (!sliderValue) return;

        if (tab === 'Open') {
            const maxMargin = Number(profileBalance);
            if (maxMargin > 0) {
                // If Currency is USDT (Margin), use % of Balance directly
                // If Currency is APT (Size), calculate Size = (%Balance * Lev) / Price
                if (amountCurrency === 'USDT') {
                    const calcAmount = (maxMargin * sliderValue) / 100;
                    setAmount(calcAmount.toFixed(2));
                } else {
                    const execPrice = Number(price) || 0;
                    if (execPrice > 0) {
                        const marginToUse = (maxMargin * sliderValue) / 100;
                        const calcSize = (marginToUse * leverage) / execPrice;
                        setAmount(calcSize.toFixed(6));
                    }
                }
            }
        } else {
            const aptPosition = positions.find(p => String(p.market_id) === '14'); // 14 = APT
            if (aptPosition) {
                const size = Math.abs(Number(aptPosition.size));

                // If Currency is APT (Size), use % of Size directly
                // If Currency is USDT (Value), calculate Value = (%Size * Price)
                if (amountCurrency === 'APT') {
                    const calcSize = (size * sliderValue) / 100;
                    setAmount(calcSize.toFixed(6));
                } else {
                    const execPrice = Number(price) || 0;
                    if (execPrice > 0) {
                        const sizeToUse = (size * sliderValue) / 100;
                        const calcValue = sizeToUse * execPrice;
                        setAmount(calcValue.toFixed(2));
                    }
                }
            }
        }
    }, [sliderValue, tab, profileBalance, positions, amountCurrency, leverage, price]);


    const handleOrder = async (btnSide) => {
        // btnSide: 'buy' or 'sell'
        debugger;
        if (!amount || Number(amount) <= 0) {
            alert('Please enter a valid amount');
            return;
        }

        const isClose = tab === 'Close';
        const execPrice = Number(price) || 0;
        if (execPrice <= 0) {
            alert('Invalid Price');
            return;
        }

        // --- 1. Calculate Standardized Size (APT) ---
        let finalSize = 0;
        if (amountCurrency === 'APT') {
            finalSize = Number(amount);
        } else {
            // Input is USDT
            if (!isClose) {
                // Open Mode: Input is MARGIN (USDT)
                // Size = (Margin * Lev) / Price
                finalSize = (Number(amount) * leverage) / execPrice;
                console.log("Final Size", finalSize);
            } else {
                // Close Mode: Input is NOTIONAL VALUE (USDT)
                // Size = Value / Price
                finalSize = Number(amount) / execPrice;
            }
        }

        // --- 2. Validation ---
        if (!isClose) {
            // OPEN Order Validation: Check Cost vs Balance
            // Cost = (Size * Price) / Leverage
            const estimatedCost = (finalSize * execPrice) / leverage;
            console.log("Estimated Cost", estimatedCost);
            if (estimatedCost > Number(profileBalance)) {
                alert(`Insufficient Profile Balance. Required: ${estimatedCost.toFixed(2)} USDT, Avail: ${Number(profileBalance).toFixed(2)} USDT`);
                return;
            }
        } else {
            // CLOSE Order Validation: Check Size vs Position
            const aptPosition = positions.find(p => String(p.market_id) === '14');
            if (!aptPosition) {
                alert('No open APT position to close');
                return;
            }

            const posSize = Math.abs(Number(aptPosition.size));
            if (finalSize > posSize * 1.01) { // 1% buffer for rounding? Or strict? Strict is better but floats...
                alert(`Cannot close more than open position size (${posSize.toFixed(6)} APT). Your order: ${finalSize.toFixed(6)} APT`);
                return;
            }
        }


        setIsSubmitting(true);
        try {
            console.log("Placing order...", {
                isClose,
                side: btnSide,
                inputAmount: amount,
                inputCurrency: amountCurrency,
                calculatedSize: finalSize,
                price: execPrice,
                leverage
            });

            await placeOrder({
                marketSymbol: 'APT',
                side: btnSide,
                type: mode,
                size: finalSize.toFixed(6), // Ensure string format
                price: price, // For Limit orders
                leverage: leverage,
                takeProfit: tpSlEnabled && tpValue ? tpValue : 0,
                stopLoss: tpSlEnabled && slValue ? slValue : 0,
                isClose: isClose
            });

            alert('Order placed successfully!');
            fetchData(); // Refresh balances/positions
            setAmount('');
            setSliderValue(0);

        } catch (error) {
            console.error(error);
            alert('Failed to place order: ' + (error.message || 'Unknown error'));
        } finally {
            setIsSubmitting(false);
        }
    };

    // --- Dynamic Calculations for Summary Grid ---
    const calculateSummary = () => {
        const execPrice = Number(price) || 0;
        const lev = Number(leverage) || 1;
        const inputVal = Number(amount) || 0;

        let posSizeAPT = 0;
        let posValueUSDT = 0;
        let requiredMargin = 0;

        if (execPrice > 0 && inputVal > 0) {
            if (amountCurrency === 'USDT') {
                // Input is Margin (Open) or Value (Close -> treated as Value for Open sim)
                // For Open Tab: Input is Margin.
                // For Close Tab: Input is Value.

                if (tab === 'Open') {
                    requiredMargin = inputVal;
                    posValueUSDT = inputVal * lev;
                    posSizeAPT = posValueUSDT / execPrice;
                } else {
                    // Close Tab (Value Input)
                    posValueUSDT = inputVal;
                    posSizeAPT = posValueUSDT / execPrice;
                    requiredMargin = posValueUSDT / lev;
                }
            } else {
                // Input is APT (Size)
                posSizeAPT = inputVal;
                posValueUSDT = posSizeAPT * execPrice;
                requiredMargin = posValueUSDT / lev;
            }
        }

        // Liq Price Constants (Approx)
        // MMR (Maintenance Margin Rate) - assuming 0.5% (0.005) standard for APT/Major
        const MMR = 0.005;

        // Liq Price Long = Entry * (1 - (1/Lev - MMR))
        const liqPriceLong = execPrice > 0 ? execPrice * (1 - (1 / lev - MMR)) : 0;

        // Liq Price Short = Entry * (1 + (1/Lev - MMR))
        const liqPriceShort = execPrice > 0 ? execPrice * (1 + (1 / lev - MMR)) : 0;

        return {
            apt: posSizeAPT,
            usdt: posValueUSDT,
            margin: requiredMargin,
            liqLong: liqPriceLong,
            liqShort: liqPriceShort
        };
    };

    const summary = calculateSummary();

    const activeColor = tab === 'Open' ? '#3dd2e5' : '#F6465D';

    return (
        <div className="flex flex-col h-full bg-brand-bg">
            {/* Header with wallet info */}
            <div className="flex items-start justify-between px-3 py-2 border-b border-brand-border">
                <div className="flex gap-4">
                    <div className="flex flex-col">
                        <span className="text-[10px] font-medium mb-0.5 text-brand-text-secondary">Wallet Balance</span>
                        <span className="text-xs font-bold font-mono text-brand-text-primary">{Number(walletBalance).toFixed(2)} USDT</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] font-medium mb-0.5 text-brand-text-secondary">Profile Balance</span>
                        <span className="text-xs font-bold font-mono text-brand-text-primary">{Number(profileBalance).toFixed(2)} USDT</span>
                    </div>
                </div>
                <div className="flex gap-1.5 ml-2">
                    <button
                        onClick={() => { setTransferTab('deposit'); setIsTransferModalOpen(true); }}
                        className="p-1.5 rounded transition-colors bg-brand-bg-secondary text-brand-text-secondary hover:bg-brand-hover"
                    >
                        <Download className="w-3.5 h-3.5" />
                    </button>
                    <button
                        onClick={() => { setTransferTab('withdraw'); setIsTransferModalOpen(true); }}
                        className="p-1.5 rounded transition-colors bg-brand-bg-secondary text-brand-text-secondary hover:bg-brand-hover"
                    >
                        <Upload className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>

            {/* Isolated / Hedge Mode */}
            <div className="flex px-3 py-2 gap-2">
                {['Isolated', 'Hedge'].map((mode) => (
                    <button
                        key={mode}
                        onClick={() => setMarginType(mode)}
                        className={`flex-1 py-1 text-[10px] font-bold rounded border transition-all ${marginType === mode
                            ? 'bg-brand-bg-secondary border-brand-border-light text-brand-text-primary'
                            : 'bg-transparent border-brand-border-light text-brand-text-secondary'
                            }`}
                    >
                        {mode}
                    </button>
                ))}
            </div>

            {/* Open / Close Tabs */}
            <div className="flex h-[32px] mb-3 border-b border-brand-border">
                {['Open', 'Close'].map((t) => (
                    <button
                        key={t}
                        onClick={() => setTab(t)}
                        className={`flex-1 text-xs font-bold transition-all relative ${tab === t ? 'text-brand-text-primary' : 'text-brand-text-secondary'
                            }`}
                    >
                        {t}
                        {tab === t && (
                            <div className={`absolute bottom-0 left-0 right-0 h-[2px] ${t === 'Open' ? 'bg-brand-accent-cyan' : 'bg-brand-accent-red'
                                }`} />
                        )}
                    </button>
                ))}
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-1 custom-scrollbar">

                {/* Market / Limit Tabs */}
                <div className="flex gap-2 mb-4">
                    <button
                        onClick={() => setMode('market')}
                        className="px-3 py-1 rounded text-[11px] font-bold transition-all"
                        style={{
                            backgroundColor: mode === 'market' ? 'var(--brand-bg-secondary)' : 'transparent',
                            color: mode === 'market' ? 'var(--brand-accent-cyan)' : 'var(--brand-text-secondary)'
                        }}
                    >
                        Market
                    </button>
                    <button
                        onClick={() => setMode('limit')}
                        className={`px-3 py-1 rounded text-xs font-bold transition-all ${mode === 'limit'
                            ? 'bg-brand-dark text-brand-accent-cyan'
                            : 'text-brand-text-secondary hover:text-brand-text-primary'
                            }`}
                    >
                        Limit
                    </button>
                </div>

                {/* Leverage Slider */}
                <div className="mb-4 px-3 py-2 pl-5 border rounded-lg flex items-center justify-between bg-brand-input" style={{ borderColor: 'var(--brand-border-light)' }}>
                    <div className="flex-1 relative h-5 flex items-center mr-4 group">
                        <input
                            type="range"
                            min="1"
                            max={maxLeverage}
                            step="1"
                            value={leverage}
                            onChange={(e) => setLeverage(Number(e.target.value))}
                            className="absolute inset-0 w-full h-full opacity-0 z-50 cursor-pointer"
                        />
                        <div className="absolute left-0 right-0 h-[4px] rounded-full z-0 pointer-events-none" style={{ backgroundColor: 'var(--brand-border)' }}></div>
                        <div
                            className="absolute left-0 h-[4px] bg-brand-accent-cyan rounded-l-full z-0 pointer-events-none transition-all duration-75 ease-out"
                            style={{ width: `${((leverage - 1) / (maxLeverage - 1)) * 100}%` }}
                        ></div>
                        {[1, Math.round(maxLeverage * 0.25), Math.round(maxLeverage * 0.5), Math.round(maxLeverage * 0.75), maxLeverage].map((tick) => (
                            <div
                                key={tick}
                                className={`absolute w-2.5 h-2.5 rounded-full z-10 pointer-events-none transition-colors ${leverage >= tick ? 'bg-brand-accent-cyan border-2 border-brand-bg' : 'bg-brand-text-secondary'
                                    }`}
                                style={{ left: `${((tick - 1) / (maxLeverage - 1)) * 100}%`, transform: 'translateX(-50%)' }}
                            />
                        ))}
                        <div
                            className="absolute w-6 h-6 rounded-full flex items-center justify-center z-20 pointer-events-none transition-all duration-75 ease-out"
                            style={{ backgroundColor: 'rgba(61,210,229,0.3)', left: `${((leverage - 1) / (maxLeverage - 1)) * 100}%`, transform: 'translateX(-50%)' }}
                        >
                            <div className="w-3 h-3 bg-brand-accent-cyan rounded-full shadow-sm"></div>
                        </div>
                    </div>

                    <div className="w-12 h-7 bg-brand-input border rounded flex items-center justify-center px-1 transition-colors relative" style={{ borderColor: 'var(--brand-border-light)' }}>
                        <input
                            type="number"
                            min="1"
                            max={maxLeverage}
                            value={leverage}
                            onChange={(e) => {
                                let val = parseInt(e.target.value);
                                if (!isNaN(val)) {
                                    if (val > maxLeverage) val = maxLeverage;
                                    if (val < 1) val = 1;
                                    setLeverage(val);
                                } else {
                                    setLeverage('')
                                }
                            }}
                            onBlur={() => {
                                if (leverage === '' || leverage < 1) setLeverage(1);
                            }}
                            className="w-full bg-transparent text-sm text-brand-text-primary font-mono focus:outline-none p-0 z-10"
                        />
                        <span className="absolute right-1 text-[#848E9C] text-[10px] font-bold pointer-events-none">x</span>
                    </div>
                </div>

                {/* Limit Price Input (Only show if Limit) */}
                {mode === 'limit' && (
                    <div className="mb-3">
                        <div className="flex justify-between text-[10px] text-[#848E9C] mb-1">
                            <span>Price</span>
                            <span className="text-[#3dd2e5] font-bold cursor-pointer">Mid</span>
                        </div>
                        <div className="bg-brand-input rounded border border-brand-accent-cyan h-8 flex items-center px-2 justify-between">
                            <input
                                type="text"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                className="bg-transparent text-sm text-brand-text-primary font-mono focus:outline-none w-full"
                            />
                            <span className="text-[10px] font-bold text-brand-text-primary">USDT</span>
                        </div>
                    </div>
                )}

                {/* Amount Input */}
                <div className="mb-3">
                    <div className="flex justify-between text-[10px] text-[#848E9C] mb-1">
                        <span>
                            {tab === 'Open'
                                ? (amountCurrency === 'USDT' ? 'Margin' : 'Size (APT)')
                                : (amountCurrency === 'APT' ? 'Size' : 'Value (USDT)')
                            }
                        </span>
                        {tab === 'Open' && <span className="text-brand-text-secondary">Avail: <span className="text-brand-text-primary">{Number(profileBalance).toFixed(2)} USDT</span></span>}
                    </div>
                    <div className="bg-brand-input rounded border hover:border-brand-text-secondary transition-colors h-9 flex items-center px-2 justify-between" style={{ borderColor: 'var(--brand-border-light)' }}>
                        <input
                            type="text"
                            placeholder="0.00"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="bg-transparent text-sm text-brand-text-primary font-mono focus:outline-none w-full placeholder-brand-text-secondary"
                        />
                        {/* Enabled currency toggle */}
                        <div
                            className="flex items-center gap-1.5 shrink-0 p-1 rounded transition-colors cursor-pointer hover:bg-brand-dark"
                            onClick={() => setAmountCurrency(prev => prev === 'APT' ? 'USDT' : 'APT')}
                        >
                            <span className="text-[10px] font-bold text-brand-text-primary">{amountCurrency}</span>
                            <ArrowLeftRight className="w-3 h-3 text-[#848E9C]" />
                        </div>
                    </div>
                </div>
                {/* Percentage Slider */}
                <div className="mb-4 px-3 py-2 border rounded-lg flex items-center justify-between bg-brand-input" style={{ borderColor: 'var(--brand-border-light)' }}>
                    <div className="flex-1 relative h-5 flex items-center mr-4 group">
                        <input
                            type="range"
                            min="0"
                            max="100"
                            step="25"
                            value={sliderValue}
                            onChange={(e) => setSliderValue(Number(e.target.value))}
                            className="absolute inset-0 w-full h-full opacity-0 z-50 cursor-pointer"
                        />
                        <div className="absolute left-0 right-0 h-[3px] rounded-full z-0 pointer-events-none" style={{ backgroundColor: 'var(--brand-border)' }}></div>
                        <div
                            className="absolute left-0 h-[3px] bg-brand-accent-cyan rounded-l-full z-0 pointer-events-none"
                            style={{ width: `${sliderValue}%` }}
                        ></div>
                        <div
                            className="absolute w-3.5 h-3.5 rounded-full bg-brand-text-secondary border shadow-lg z-20 pointer-events-none transition-transform duration-75 ease-out group-hover:scale-110"
                            style={{ borderColor: 'var(--brand-bg)', left: `${sliderValue}%`, transform: 'translateX(-50%)' }}
                        ></div>
                    </div>
                    <div className="w-10 h-7 bg-brand-dark border text-brand-text-primary text-2xs font-bold flex items-center justify-center rounded" style={{ borderColor: 'var(--brand-border-light)' }}>
                        {sliderValue}%
                    </div>
                </div>

                {/* Buy / Sell Mock Info */}
                <div className="flex justify-between text-[10px] font-bold mb-3">
                    <span className="text-brand-text-secondary">Buy <span className="text-brand-text-primary">0.00 {amountCurrency}</span></span>
                    <span className="text-brand-text-secondary">Sell <span className="text-brand-text-primary">0.00 {amountCurrency}</span></span>
                </div>

                {/* TP/SL Advanced Section */}
                <div className="mb-4 p-3 bg-brand-input rounded-lg border" style={{ borderColor: 'var(--brand-border-light)' }}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setTpSlEnabled(!tpSlEnabled)}>
                            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${tpSlEnabled
                                ? 'bg-brand-accent-cyan border-brand-accent-cyan'
                                : 'bg-brand-dark border-brand-hover hover:border-brand-text-secondary'
                                }`}>
                                {tpSlEnabled && (
                                    <svg className="w-3 h-3 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                )}
                            </div>
                            <span className="text-[11px] font-bold text-brand-text-primary select-none">TP/SL</span>
                        </div>

                        {tpSlEnabled && (
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setTpSlSide('long')}
                                    className={`text-[10px] font-bold transition-colors ${tpSlSide === 'long' ? 'text-[#3dd2e5]' : 'text-[#848E9C] hover:text-[#EAECEF]'}`}
                                >
                                    Long
                                </button>
                                <button
                                    onClick={() => setTpSlSide('short')}
                                    className={`text-[10px] font-bold transition-colors ${tpSlSide === 'short' ? 'text-[#3dd2e5]' : 'text-[#848E9C] hover:text-[#EAECEF]'}`}
                                >
                                    Short
                                </button>
                            </div>
                        )}
                    </div>

                    {tpSlEnabled && (
                        <div className="mt-3 space-y-3 animate-in fade-in slide-in-from-top-1 duration-200">
                            {/* Take Profit Row */}
                            <div className="flex gap-2">
                                <div className="flex-1 bg-brand-input border rounded h-8 flex items-center px-2 gap-2" style={{ borderColor: 'var(--brand-border-light)' }}>
                                    <span className="text-brand-text-secondary text-[11px]">TP</span>
                                    <input
                                        type="text"
                                        value={tpValue}
                                        onChange={(e) => setTpValue(e.target.value)}
                                        className="bg-transparent flex-1 w-full text-[11px] font-mono text-brand-text-primary text-right focus:outline-none"
                                    />
                                </div>
                                <div className="flex-1 bg-brand-input border rounded h-8 flex items-center px-2 gap-2" style={{ borderColor: 'var(--brand-border-light)' }}>
                                    <div className="flex-1 flex items-center justify-between gap-1">
                                        <span className="text-brand-text-secondary text-[11px]">Gain</span>
                                        <input type="text" className="bg-transparent w-full text-[11px] font-mono text-brand-text-primary text-right focus:outline-none" />
                                    </div>
                                    <span className="text-brand-text-secondary text-[11px] font-bold">%</span>
                                </div>
                            </div>

                            {/* Expected PnL (Win) */}
                            <div className="flex justify-between text-[10px]">
                                <span className="text-brand-text-secondary">Expected PnL :</span>
                                <span className="text-brand-accent-green font-mono">0.00 USDT</span>
                            </div>

                            {/* Stop Loss Row */}
                            <div className="flex gap-2">
                                <div className="flex-1 bg-brand-input border rounded h-8 flex items-center px-2 gap-2" style={{ borderColor: 'var(--brand-border-light)' }}>
                                    <span className="text-brand-text-secondary text-[11px]">SL</span>
                                    <input
                                        type="text"
                                        value={slValue}
                                        onChange={(e) => setSlValue(e.target.value)}
                                        className="bg-transparent flex-1 w-full text-[11px] font-mono text-brand-text-primary text-right focus:outline-none"
                                    />
                                </div>
                                <div className="flex-1 bg-brand-input border rounded h-8 flex items-center px-2 gap-2" style={{ borderColor: 'var(--brand-border-light)' }}>
                                    <div className="flex-1 flex items-center justify-between gap-1">
                                        <span className="text-brand-text-secondary text-[11px]">Loss</span>
                                        <input type="text" className="bg-transparent w-full text-[11px] font-mono text-brand-text-primary text-right focus:outline-none" />
                                    </div>
                                    <span className="text-brand-text-secondary text-[11px] font-bold">%</span>
                                </div>
                            </div>

                            {/* Expected PnL (Loss) */}
                            <div className="flex justify-between text-[10px]">
                                <span className="text-brand-text-secondary">Expected PnL :</span>
                                <span className="text-brand-accent-red font-mono">0.00 USDT</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mb-4">
                    <button
                        onClick={() => handleOrder('buy')}
                        disabled={isSubmitting}
                        className={`flex-1 bg-brand-input text-brand-accent-cyan font-bold py-3 rounded-lg text-sm transition-all border border-brand-accent-cyan border-b-[3px] hover:brightness-110 active:border-b active:translate-y-[2px] disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                        {isSubmitting ? 'Processing...' : (tab === 'Open' ? 'Open Long' : 'Close Short')}
                    </button>
                    <button
                        onClick={() => handleOrder('sell')}
                        disabled={isSubmitting}
                        className={`flex-1 bg-brand-input text-brand-accent-red font-bold py-3 rounded-lg text-sm transition-all border border-brand-accent-red border-b-[3px] hover:brightness-110 active:border-b active:translate-y-[2px] disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                        {isSubmitting ? 'Processing...' : (tab === 'Open' ? 'Open Short' : 'Close Long')}
                    </button>

                    {/* 
                     NOTE on Close Logic Buttons:
                     - Closing a Long Position requires Selling (Short direction order).
                     - Closing a Short Position requires Buying (Long direction order).
                     - The labels above align with the USER INTENT:
                       - User clicks "Close Long" -> Code calls handleOrder('sell')
                       - User clicks "Close Short" -> Code calls handleOrder('buy')
                    */}
                </div>

                {/* Summary Grid */}
                <div className="space-y-2 text-[11px] font-medium mb-4">
                    {/* Est. Liq. Price */}
                    <div className="flex justify-between items-center">
                        <span className="text-brand-text-primary">Est. Liq. Price</span>
                        <div className="flex items-center gap-1.5 font-mono">
                            <span className="text-brand-accent-green border-b border-dashed cursor-help hover:border-solid" style={{ borderColor: 'rgba(14, 203, 129, 0.4)' }}>${summary.liqLong > 0 ? summary.liqLong.toFixed(2) : '0.00'}</span>
                            <span className="text-brand-text-secondary">/</span>
                            <span className="text-brand-accent-red border-b border-dashed cursor-help hover:border-solid" style={{ borderColor: 'rgba(246, 70, 93, 0.4)' }}>${summary.liqShort > 0 ? summary.liqShort.toFixed(2) : '0.00'}</span>
                        </div>
                    </div>

                    {/* Value */}
                    <div className="flex justify-between items-center">
                        <span className="text-brand-text-primary">Value</span>
                        <div className="flex items-center gap-1.5 font-mono">
                            <span className="text-brand-accent-green border-b border-dashed cursor-help hover:border-solid" style={{ borderColor: 'rgba(14, 203, 129, 0.4)' }}>${summary.usdt.toFixed(2)}</span>
                            <span className="text-brand-text-secondary">/</span>
                            <span className="text-brand-accent-red border-b border-dashed cursor-help hover:border-solid" style={{ borderColor: 'rgba(246, 70, 93, 0.4)' }}>${summary.usdt.toFixed(2)}</span>
                        </div>
                    </div>

                    {/* Margin */}
                    <div className="flex justify-between items-center">
                        <span className="text-brand-text-primary">Margin</span>
                        <div className="flex items-center gap-1.5 font-mono">
                            <span className="text-brand-accent-green border-b border-dashed cursor-help hover:border-solid" style={{ borderColor: 'rgba(14, 203, 129, 0.4)' }}>${summary.margin.toFixed(2)}</span>
                            <span className="text-brand-text-secondary">/</span>
                            <span className="text-brand-accent-red border-b border-dashed cursor-help hover:border-solid" style={{ borderColor: 'rgba(246, 70, 93, 0.4)' }}>${summary.margin.toFixed(2)}</span>
                        </div>
                    </div>

                    {/* Slippage */}
                    <div className="flex justify-between items-center">
                        <span className="text-brand-text-primary">Slippage</span>
                        <div className="flex items-center gap-1.5 font-mono">
                            <span className="text-brand-accent-green border-b border-dashed cursor-help hover:border-solid" style={{ borderColor: 'rgba(14, 203, 129, 0.4)' }}>0.05 %</span>
                            <span className="text-brand-text-secondary">/</span>
                            <span className="text-brand-accent-red border-b border-dashed cursor-help hover:border-solid" style={{ borderColor: 'rgba(246, 70, 93, 0.4)' }}>0.05 %</span>
                        </div>
                    </div>

                    {/* Estimated fees */}
                    <div className="flex justify-between items-center pt-0.5">
                        <span className="text-brand-text-primary">Estimated fees</span>
                        <span className="text-brand-text-primary font-bold">0.05% / Zero</span>
                    </div>
                </div>

                {/* Account Overview */}
                <div className="space-y-2 text-[11px]">
                    <h3 className="text-brand-text-primary font-bold text-xs mb-2">Account Overview</h3>
                    <div className="flex justify-between">
                        <span className="text-brand-text-secondary border-b border-dashed cursor-pointer hover:text-brand-text-primary" style={{ borderColor: 'rgba(132, 142, 156, 0.5)' }}>Account Equity</span>
                        <span className="text-brand-text-primary font-mono font-bold">$ 0.00 USDT</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-brand-text-secondary border-b border-dashed cursor-pointer hover:text-brand-text-primary" style={{ borderColor: 'rgba(132, 142, 156, 0.5)' }}>Balance</span>
                        <span className="text-brand-text-primary font-mono font-bold">$ 0.00 USDT</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-brand-text-secondary border-b border-dashed cursor-pointer hover:text-brand-text-primary" style={{ borderColor: 'rgba(132, 142, 156, 0.5)' }}>Balance available to trade</span>
                        <span className="text-brand-text-primary font-mono font-bold">$ 0.00 USDT</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-brand-text-secondary border-b border-dashed cursor-pointer hover:text-brand-text-primary" style={{ borderColor: 'rgba(132, 142, 156, 0.5)' }}>Unrealised PnL</span>
                        <span className="text-[#0ECB81] font-mono font-bold">$ 0.00 USDT</span>
                    </div>
                </div>
            </div>

            <FundsTransferModal
                isOpen={isTransferModalOpen}
                initialTab={transferTab}
                onClose={() => setIsTransferModalOpen(false)}
            />
        </div>
    );
}
