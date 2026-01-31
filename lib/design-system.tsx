/**
 * Exchange Design System - Centralized Tokens
 * All design values are defined here for consistency across the application
 * Change values here to update the entire application instantly
 */

export const DesignTokens = {
  // Typography Sizes (rem-based)
  fontSize: {
    xs: '0.625rem',    // 10px - Small labels, captions
    sm: '0.75rem',     // 12px - Tab text, headers
    md: '0.875rem',    // 14px - Body text, list items
    lg: '1rem',        // 16px - Large body text
    xl: '1.125rem',    // 18px - Section titles
    '2xl': '1.25rem',  // 20px - Main titles
  },

  // Colors - Brand Palette
  colors: {
    // Backgrounds
    bg: '#0B0E11',           // Primary background
    bgSecondary: '#1E2329',  // Secondary background (panels, rows)
    bgTertiary: '#121618',   // Tertiary background
    
    // Text
    textPrimary: '#FFFFFF',     // Primary text (white)
    textSecondary: '#848E9C',   // Secondary text (gray)
    textTertiary: '#5E6673',    // Tertiary text (darker gray)
    
    // Borders
    border: '#1E2026',       // Primary border
    borderLight: '#2B3139',  // Light border
    
    // Accents
    cyan: '#3dd2e5',         // Accent cyan (active states)
    green: '#0ECB81',        // Positive, success
    red: '#F6465D',          // Negative, danger
    orange: '#F7931A',       // Warning
    blue: '#627EEA',         // Info, pending
    lime: '#14F195',         // Highlight
  },

  // Border Radius
  radius: {
    sm: '0.375rem',  // 6px
    md: '0.5rem',    // 8px
    lg: '0.75rem',   // 12px
    xl: '1rem',      // 16px
  },

  // Spacing (rem-based)
  spacing: {
    xs: '0.25rem',   // 4px
    sm: '0.5rem',    // 8px
    md: '1rem',      // 16px
    lg: '1.5rem',    // 24px
    xl: '2rem',      // 32px
    '2xl': '2.5rem', // 40px
  },

  // Common Component Heights
  heights: {
    header: '3.125rem',     // 50px
    ticker: '3.125rem',     // 50px
    tabBar: '2.5rem',       // 40px
  },

  // Padding presets for consistent spacing
  padding: {
    panelSmall: '0.5rem',   // Compact rows (4px vertical, 8px horizontal)
    panelMedium: '1rem',    // Normal rows (16px vertical, 16px horizontal)
    panelLarge: '1.5rem',   // Spacious rows (24px)
  },
};

/**
 * Usage Guide:
 * 
 * Use CSS variables defined in app/globals.css:
 *   - Colors: var(--brand-bg), var(--brand-text-primary), var(--brand-accent-cyan), etc.
 *   - Font sizes: var(--brand-font-size-sm), var(--brand-font-size-md), etc.
 *   - Spacing: var(--brand-size-sm), var(--brand-size-md), etc.
 *   - Border radius: var(--brand-radius-sm), var(--brand-radius-md), etc.
 * 
 * Example in components:
 *   <div style={{ 
 *     backgroundColor: 'var(--brand-bg)', 
 *     color: 'var(--brand-text-primary)',
 *     padding: 'var(--brand-size-sm) var(--brand-size-md)',
 *     fontSize: 'var(--brand-font-size-sm)'
 *   }}>
 * 
 * To update globally: Modify the CSS variables in app/globals.css
 * All components automatically update with new values
 */
