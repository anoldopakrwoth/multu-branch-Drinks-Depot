import type { Config } from 'tailwindcss';
const config: Config = { content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { navy: '#0a1a2f', 'navy-light': '#1a2f4a', green: '#25D366', danger: '#e60000', warning: '#ff8c00', purple: '#7b2ff7', info: '#007bff' }, fontFamily: { sans: ['Inter', 'Arial', 'sans-serif'] }, boxShadow: { card: '0 2px 12px rgba(10,26,47,.06)' } } }, plugins: [] };
export default config;
