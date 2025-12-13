/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      },

      colors: {
        /* =========================
           BRAND CORE (from logo)
        ========================= */
        brand: {
          navy: '#0F3866',     // Primary brand color (logo dark)
          teal: '#169BA0',     // Logo accent / primary action
          aqua: '#87B5C4',     // Soft supporting color
        },

        /* =========================
           LIGHT THEME
        ========================= */
        light: {
          background: '#F7FAFC',        // Clean, airy background
          surface: '#FFFFFF',           // Cards, modals
          surfaceMuted: '#EDF4F6',      // Subtle panels / tables

          textPrimary: '#0F172A',        // Near-black, readable
          textSecondary: '#475569',      // Muted slate
          textMuted: '#94A3B8',

          primary: '#169BA0',            // Main CTA (logo teal)
          primaryHover: '#138A8E',

          accent: '#0F3866',             // Links, emphasis
          accentSoft: '#E6F2F4',

          border: '#E2E8F0',

          success: '#2FB8A0',            // Harmonized green-teal
          warning: '#F59E0B',
          error: '#EF4444',
        },

        /* =========================
           DARK THEME
        ========================= */
        dark: {
          background: '#0B1220',         // Deep navy-black
          surface: '#0F1B2D',            // Cards
          surfaceMuted: '#12223A',

          textPrimary: '#E5EEF5',
          textSecondary: '#A5B4C3',
          textMuted: '#6B7280',

          primary: '#1DB4B8',            // Brighter teal for contrast
          primaryHover: '#169BA0',

          accent: '#87B5C4',             // Aqua highlight
          accentSoft: '#1A3440',

          border: '#1E293B',

          success: '#3ED6B8',
          warning: '#FACC15',
          error: '#F87171',
        },
      },
    },
  },
  darkMode: 'class',
  plugins: [],
};
