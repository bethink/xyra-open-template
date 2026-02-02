'use client';

import React, { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';

const PAIRS = [
    {
        id: 'btc',
        slug: 'BTC-PERP',
        baseContent: '₿',
        baseColor: '#F7931A',
        price: '88,939.00',
        change: '-1.22 %',
        isNegative: true,
        volume: '145,744.29'
    },
    {
        id: 'eth',
        slug: 'ETH-PERP',
        baseContent: 'Ξ',
        baseColor: '#627EEA',
        price: '2,917.40',
        change: '-2.47 %',
        isNegative: true,
        volume: '93,248.48'
    },
    {
        id: 'sol',
        slug: 'SOL-PERP',
        baseContent: 'S',
        baseColor: '#14F195',
        price: '127.01',
        change: '-1.71 %',
        isNegative: true,
        volume: '13,263.01'
    },
    {
        id: 'apt',
        slug: 'APT-PERP',
        baseContent: '⌗',
        baseColor: '#FFFFFF',
        price: '1.57',
        change: '-0.19 %',
        isNegative: true,
        volume: '283,804.81'
    }
];

export default function TickerBar() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedPair, setSelectedPair] = useState(PAIRS[0]);

    // Helper component for stat items
    const StatItem = ({ label, value, valueColor = "text-brand-text-primary", hasBorder = true }: { label: string; value: string; valueColor?: string; hasBorder?: boolean }) => (
        <div className={`flex flex-col justify-center px-4 h-full min-w-fit ${hasBorder ? 'border-r border-brand-border' : ''}`}>
            <span className="text-xs font-medium leading-tight mb-0.5 text-brand-text-secondary">{label}</span>
            <span className={`text-md font-bold leading-tight font-mono ${valueColor}`}>{value}</span>
        </div>
    );

    const handleSelect = (pair: typeof PAIRS[0]) => {
        setSelectedPair(pair);
        setIsOpen(false);
    };

    return (
        <div className="h-[3.125rem] min-h-[3.125rem] flex items-center w-full relative z-20 bg-brand-bg">
            {/* Pair Selector Container */}
            <div className="relative h-full z-[100]">
                {/* Trigger */}
                <div
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex items-center pl-4 pr-4 h-full min-w-fit cursor-pointer group transition-colors border-r border-brand-border"
                >
                    <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white mr-3 transition-colors"
                        style={{ backgroundColor: selectedPair.baseColor }}
                    >
                        <span className="font-bold text-lg drop-shadow-sm">{selectedPair.baseContent}</span>
                    </div>
                    <span className="lg:min-w-[6rem] text-2xl font-bold mr-2 tracking-tight text-brand-text-primary group-hover:transition-colors">
                        {selectedPair.slug}
                    </span>
                    <ChevronDown className={`w-4 h-4 transition-all duration-200 text-brand-text-secondary ${isOpen ? 'rotate-180' : ''}`} />
                </div>

                {/* Dropdown Menu */}
                {isOpen && (
                    <>
                        {/* Backdrop to close on click outside */}
                        <div className="fixed inset-0 z-[90] bg-transparent" onClick={() => setIsOpen(false)} />

                        {/* Menu */}
                        <div className="absolute top-full left-0 mt-1 w-[420px] rounded-lg shadow-2xl z-[100] overflow-hidden ring-1 ring-black/50 bg-brand-bg-secondary border border-brand-border-light">
                            {/* Header */}
                            <div className="flex items-center px-4 py-3 border-b border-brand-border-light bg-brand-bg-secondary">
                                <span className="text-sm font-semibold uppercase tracking-wider text-brand-text-secondary">Pair</span>
                                <div className="flex-1" />
                                <div className="w-32 text-right">
                                    <span className="text-sm font-semibold uppercase tracking-wider text-brand-text-secondary">Price / 24h</span>
                                </div>
                                <div className="w-24 text-right">
                                    <span className="text-sm font-semibold uppercase tracking-wider text-brand-text-secondary">Vol</span>
                                </div>
                            </div>

                            {/* List */}
                            <div className="max-h-[320px] overflow-y-auto py-1">
                                {PAIRS.map((pair) => (
                                    <div
                                        key={pair.id}
                                        onClick={() => handleSelect(pair)}
                                        className="flex items-center px-4 py-3 cursor-pointer transition-colors group border-l-2 border-transparent hover:bg-brand-hover hover:border-l-brand-accent-cyan"
                                    >
                                        {/* Pair Info */}
                                        <div className="flex items-center min-w-[140px]">
                                            <div
                                                className="w-8 h-8 rounded-full flex items-center justify-center text-white mr-3"
                                                style={{ backgroundColor: pair.baseColor }}
                                            >
                                                <span className="font-bold text-sm shadow-sm">{pair.baseContent}</span>
                                            </div>
                                            <span className={`text-lg font-bold transition-colors ${selectedPair.id === pair.id ? 'text-brand-accent-cyan' : 'text-brand-text-primary'}`}>
                                                {pair.slug}
                                            </span>
                                        </div>

                                        {/* Spacer */}
                                        <div className="flex-1" />

                                        {/* Price & Change */}
                                        <div className="flex flex-col items-end w-32">
                                            <span className="text-base font-mono font-medium text-brand-text-primary">{pair.price}</span>
                                            <span className={`text-sm font-mono ${pair.isNegative ? 'text-brand-accent-red' : 'text-brand-accent-green'}`}>
                                                {pair.change}
                                            </span>
                                        </div>

                                        {/* Volume */}
                                        <div className="w-24 text-right pl-4">
                                            <span className="text-md font-mono text-brand-text-secondary transition-colors group-hover:text-brand-text-primary">
                                                {pair.volume}
                                                <span className="text-2xs text-brand-text-tertiary ml-1">M</span>
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* Stats Grid - Scrollable */}
            <div className="flex-1 h-full overflow-x-auto no-scrollbar flex items-center">
                {/* Dynamically update stats based on selection just for visual consistency if desired, 
                    but purely strictly mimicking 'show that part this place' for the pair name is priority. 
                    I'll keep some static or basic mapping to make it look alive. */}
                <StatItem label="Mark" value={`$${selectedPair.price}`} />
                <StatItem label="24h change" value={selectedPair.change} valueColor={selectedPair.isNegative ? "text-brand-accent-red" : "text-brand-accent-green"} />
                <StatItem label="Oracle Price" value={`$${selectedPair.price.replace('.', ',')}`} /> {/* Mock variation */}
                <StatItem label="24h volume" value={`$${selectedPair.volume}`} />
                <StatItem label="Funding" value="0.000236 %" />
                <StatItem label="Next Funding" value="37:55" hasBorder={false} />
            </div>
        </div>
    );
}
