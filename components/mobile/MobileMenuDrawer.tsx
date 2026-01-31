'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function MobileMenuDrawer({ isOpen, onClose, children }: MobileMenuDrawerProps) {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-screen w-full sm:w-[90%] md:w-[70%] bg-[#0B0E11] border-l border-[#1E2026] z-50 transform transition-transform duration-300 overflow-y-auto custom-scrollbar ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } lg:hidden`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#1E2026] sticky top-0 bg-[#0B0E11]">
          <h2 className="text-[0.875rem] font-bold text-[#FFFFFF]">Trade</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-[#1E2329] rounded transition-colors"
          >
            <X className="w-4 h-4 text-[#848E9C]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-3">{children}</div>
      </div>

      {/* Mobile Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => {}}
          className="fixed bottom-4 right-4 lg:hidden bg-[#3dd2e5] text-[#0B0E11] p-2 rounded-lg shadow-lg z-40"
        >
          <Menu className="w-5 h-5" />
        </button>
      )}
    </>
  );
}
