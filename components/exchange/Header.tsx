'use client';

import React from 'react';
import {
    CandlestickChart,
    ArrowLeftRight,
    Trophy,
    Users,
    Gift,
    BookOpen,
    FileText,
    Star,
    Info,
    CreditCard,
    Download,
    UserCircle,
    Bell,
    Settings
} from 'lucide-react';
import { useState } from 'react';
import FundsTransferModal from '../exchange/FundsTransferModal';
import ThemeToggle from '../ThemeToggle';

export default function Header() {
    const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);

    const navItems = [
        { label: 'Perps', icon: CandlestickChart, active: true },
        { label: 'Swap', icon: ArrowLeftRight, active: false },
        { label: 'Leaderboard', icon: Trophy, active: false },
        { label: 'Refer', icon: Users, active: false },
        { label: 'Rewards', icon: Gift, active: false },
        { label: 'Learn', icon: BookOpen, active: false },
        { label: 'Docs', icon: FileText, active: false },
    ];

    return (
        <header className="h-16 flex items-center justify-between px-6 fixed top-0 left-0 right-0 z-50 bg-brand-bg">
            {/* Left: Logo & Nav */}
            <div className="flex items-center gap-8">
                {/* Logo */}
                <div className="flex items-center gap-1 cursor-pointer select-none">
                    <span className="text-4xl font-bold tracking-tight text-brand-accent-cyan">Xyra</span>
                    <span className="text-4xl font-bold tracking-tight text-brand-text-tertiary">Labs</span>
                </div>

                {/* Nav */}
                <nav className="hidden xl:flex items-center gap-6">
                    {navItems.map((item) => (
                        <a
                            key={item.label}
                            href="#"
                            className={`flex items-center gap-1 text-md font-bold transition-colors ${item.active ? 'text-brand-accent-cyan' : 'text-brand-text-secondary'}`}
                        >
                            <item.icon className="w-4 h-4" strokeWidth={2.5} />
                            {item.label}
                        </a>
                    ))}
                </nav>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
                {/* VIP Button */}
                <button className="flex items-center gap-2 px-3 py-2 text-sm font-bold rounded-lg bg-brand-secondary text-brand-text-secondary transition-colors">
                    <Star className="w-3.5 h-3.5" />
                    <span>VIP</span>
                    <Info className="w-3.5 h-3.5 text-brand-text-primary" />
                </button>

                {/* Buy USDT */}
                <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg bg-brand-secondary text-brand-accent-cyan transition-colors">
                    <CreditCard className="w-4 h-4" />
                    <span>Buy USDT on Aptos</span>
                </button>

                {/* Deposit */}
                <button
                    onClick={() => setIsTransferModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg bg-brand-secondary text-brand-accent-cyan transition-colors"
                >
                    <Download className="w-4 h-4" />
                    <span>Deposit</span>
                </button>

                {/* Sign In */}
                <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg bg-brand-secondary text-brand-accent-cyan transition-colors">
                    <UserCircle className="w-4 h-4" />
                    <span>Sign in</span>
                </button>

                {/* Icons */}
                <button className="p-2 rounded-lg bg-brand-secondary text-brand-text-secondary transition-colors">
                    <Bell className="w-4 h-4" />
                </button>
                <ThemeToggle />
                <button className="p-2 rounded-lg bg-brand-secondary text-brand-text-secondary transition-colors">
                    <Settings className="w-4 h-4" />
                </button>
            </div>
            {/* Modal */}
            <FundsTransferModal
                isOpen={isTransferModalOpen}
                initialTab="deposit"
                onClose={() => setIsTransferModalOpen(false)}
            />
        </header>
    );
}
