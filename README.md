# 🎯 Autonomous On-Chain Hunter

> **Hunts alpha so you don't have to.**

A multichain crypto alpha hunting dashboard that autonomously scans new token launches, detects liquidity events, monitors whale wallets across the globe, and sends real-time alerts to stakers.

![Status](https://img.shields.io/badge/status-in%20development-cyan)
![Chains](https://img.shields.io/badge/chains-Solana%20%7C%20Ethereum%20%7C%20BSC%20%7C%20Base%20%7C%20Arbitrum%20%7C%20Polygon-blue)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Current Status](#current-status)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Features — Technical Specification](#features--technical-specification)
- [Design System](#design-system)
- [Data Sources & APIs](#data-sources--apis)
- [Getting Started](#getting-started)
- [Roadmap](#roadmap)

---

## Overview

**On-Chain Hunter (OCH)** is a real-time on-chain intelligence platform designed for crypto traders and researchers. It operates as an autonomous scanning system that continuously monitors multiple blockchain networks for:

- New token launches (Pump.fun, Raydium, Uniswap, PancakeSwap, Aerodrome, etc.)
- Liquidity additions and removals
- Unusual volume spikes and trading patterns
- Whale wallet movements and cluster behavior
- Potential rug pulls and scam tokens

The platform uses a **"Tactical Command Center"** design philosophy — a military-grade intelligence aesthetic with information-dense panels, real-time scanning animations, and threat-level classification for every data point.

---

## Current Status

### ✅ Completed

| Component | Description | Status |
|-----------|-------------|--------|
| **Project Scaffold** | React 19 + TypeScript + Tailwind CSS 4 + Vite | ✅ Done |
| **Design System** | Tactical Command Center theme — dark charcoal base, cyan/amber/crimson color coding, JetBrains Mono + Space Grotesk typography | ✅ Done |
| **CSS Theme** | Full OKLCH color palette, glow utilities, hex-grid backgrounds, scanning line animation, radar ping effects, custom scrollbar | ✅ Done |
| **Generated Assets** | 4 AI-generated hero images (hero-bg, globe-bg, scanner-bg, rug-checker-bg) hosted on CDN | ✅ Done |
| **Data Layer** | Complete TypeScript type definitions and mock data for tokens, whales, transactions, rug checks, wallet clusters, alerts | ✅ Done |
| **Dashboard Layout** | Persistent sidebar navigation with collapsible state, chain status indicators, top status ticker bar, scanning line effect | ✅ Done |
| **Routing** | All 7 routes configured (Home, Dashboard, Scanner, Rug Checker, Whale Globe, Wallet Monitor, Alerts) | ✅ Done |
| **Dependencies** | three.js installed for 3D globe, framer-motion for animations, countup.js for number tickers, recharts for charts | ✅ Done |

### 🔨 In Progress / To Build

| Component | Description | Status |
|-----------|-------------|--------|
| **Landing Page (Home)** | Hero section with animated background, feature showcase, CTA to dashboard | 🔨 To Build |
| **Dashboard (Command Center)** | Main overview with stats cards, chain activity chart, live token feed, recent alerts | 🔨 To Build |
| **Token Scanner** | Real-time token launch feed with filtering by chain/launchpad, volume spike detection, risk scoring | 🔨 To Build |
| **Rug Checker** | Token address input, multi-factor safety analysis, visual score gauge, detailed check breakdown | 🔨 To Build |
| **Whale Globe Tracker** | Interactive 3D globe with whale wallet locations, transaction arcs, real-time activity overlay | 🔨 To Build |
| **Wallet Monitor** | Wallet cluster detection, insider wallet tracking, coordinated trading alerts, relationship graph | 🔨 To Build |
| **Alerts System** | Severity-based alert feed, filtering by type/chain, staker-only gating UI | 🔨 To Build |

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Framework** | React 19 | UI rendering |
| **Language** | TypeScript 5.6 | Type safety |
| **Build Tool** | Vite 7 | Dev server & bundling |
| **Styling** | Tailwind CSS 4 | Utility-first CSS |
| **Components** | shadcn/ui (Radix) | Accessible UI primitives |
| **3D Rendering** | Three.js | Whale globe visualization |
| **Animations** | Framer Motion | Page transitions & micro-interactions |
| **Charts** | Recharts | Data visualization |
| **Routing** | Wouter | Lightweight client-side routing |
| **Icons** | Lucide React | Consistent icon set |
| **Fonts** | JetBrains Mono, Space Grotesk | Tactical monospace + geometric sans |

---

## Architecture

```
client/
├── public/              # Static config files only (favicon, robots.txt)
├── src/
│   ├── components/
│   │   ├── ui/          # shadcn/ui primitives (button, card, dialog, etc.)
│   │   ├── DashboardLayout.tsx   # Sidebar + top bar layout wrapper
│   │   ├── ErrorBoundary.tsx     # Error boundary component
│   │   └── ...                   # Feature-specific components
│   ├── contexts/
│   │   └── ThemeContext.tsx       # Dark/light theme provider
│   ├── hooks/                    # Custom React hooks
│   ├── lib/
│   │   ├── data.ts               # Types, mock data, helper functions
│   │   └── utils.ts              # General utilities
│   ├── pages/
│   │   ├── Home.tsx              # Landing page
│   │   ├── Dashboard.tsx         # Command Center overview
│   │   ├── TokenScanner.tsx      # Token launch scanner
│   │   ├── RugChecker.tsx        # Rug pull analyzer
│   │   ├── WhaleGlobe.tsx        # 3D whale tracker globe
│   │   ├── WalletMonitor.tsx     # Wallet cluster monitor
│   │   ├── Alerts.tsx            # Alert feed
│   │   └── NotFound.tsx          # 404 page
│   ├── App.tsx                   # Routes & providers
│   ├── main.tsx                  # React entry point
│   └── index.css                 # Global theme & custom utilities
server/                  # Express server (static file serving)
shared/                  # Shared constants
```

---

## Features — Technical Specification

### 1. Landing Page (Home)

**Purpose:** First impression, narrative hook, CTA to enter the dashboard.

**Requirements:**
- Hero section with generated tactical background image
- Animated headline: "Autonomous On-Chain Hunter"
- Subtitle: "Hunts alpha so you don't have to"
- Live stats counter (tokens scanned, whales tracked, rugs prevented)
- Feature cards for each major module (Scanner, Rug Checker, Globe, Wallet Monitor, Alerts)
- "Enter Command Center" CTA button leading to `/dashboard`
- Supported chains showcase with logos
- Scanning line animation overlay

---

### 2. Dashboard (Command Center)

**Purpose:** Central overview of all on-chain intelligence at a glance.

**Requirements:**
- **Stats Row:** 4 key metric cards with animated counters
  - Tokens Scanned (24h)
  - Active Whales Tracked
  - Rugs Prevented
  - Alerts Sent
- **Chain Activity Chart:** Bar/area chart showing volume per chain (Recharts)
- **Live Token Feed:** Scrolling list of latest token launches with risk badges
- **Recent Alerts Panel:** Last 5 alerts with severity color coding
- **Top Whales Panel:** Top 5 most active whale wallets
- All panels have subtle hex-grid background and glow borders on hover

---

### 3. Token Scanner

**Purpose:** Real-time feed of new token launches across all supported chains.

**Requirements:**
- **Filter Bar:** Chain selector (multi-select), launchpad filter, risk level filter, sort options
- **Token Table/Grid:** Each token card shows:
  - Token name, symbol, chain badge
  - Price and 24h change (color-coded green/red)
  - Volume (24h) with spike indicator (⚡ icon if volumeSpike=true)
  - Liquidity amount
  - Market cap
  - Holder count
  - Launch time (relative)
  - Launchpad badge (Pump.fun, Raydium, Uniswap, etc.)
  - Risk score gauge (0-100) with color coding:
    - 0-25: Green (SAFE)
    - 25-50: Cyan (LOW RISK)
    - 50-75: Amber (MEDIUM RISK)
    - 75-100: Crimson (HIGH RISK)
- **"NEW" badge** on tokens launched within last 1 hour
- **Volume Spike Alert** — pulsing amber border on tokens with unusual volume
- Click token → opens detail drawer/modal with full data

---

### 4. Rug Checker

**Purpose:** Analyze any token contract for rug pull risk factors.

**Requirements:**
- **Input Section:** Token address input field with chain selector dropdown
- **"ANALYZE" button** with scanning animation on click
- **Results Panel** (appears after analysis):
  - **Overall Safety Score:** Large circular gauge (0-100)
    - 0-30: Crimson (DANGEROUS)
    - 30-60: Amber (RISKY)
    - 60-80: Cyan (MODERATE)
    - 80-100: Green (SAFE)
  - **Individual Checks Grid:** Each check shows:
    - Check name (Liquidity Lock, Ownership, Contract Verified, Honeypot, Mint Function, Proxy Contract)
    - Status icon (✅ safe, ⚠️ warning, 🚫 danger)
    - Detail text
    - Weight percentage
  - **Key Metrics:**
    - Liquidity Locked: Yes/No + duration
    - Ownership Renounced: Yes/No
    - Top Holder Concentration: percentage
    - Honeypot Risk: Yes/No
    - Mint Function: Detected/Not Detected
    - Proxy Contract: Yes/No
- Background uses the generated rug-checker-bg image

---

### 5. Whale Globe Tracker

**Purpose:** Interactive 3D globe showing whale wallet locations and transaction flows worldwide.

**Requirements:**
- **3D Interactive Globe** (Three.js):
  - Dark globe with cyan network lines on surface
  - Whale wallet locations as glowing dots (sized by balance)
  - Transaction arcs between locations (colored by chain)
  - Auto-rotation with mouse drag to control
  - Zoom in/out
  - Click on whale dot → shows wallet info tooltip
- **Side Panel:**
  - List of tracked whale wallets with:
    - Address (truncated)
    - Label
    - Chain badge
    - Balance
    - 24h P&L (green/red)
    - Last activity time
    - Tags (Smart Money, Insider, MEV, etc.)
  - Filter by chain
  - Sort by balance/activity/P&L
- **Live Transaction Feed:** Bottom ticker showing recent whale transactions
- **NOT limited to Solana** — shows whales across all 6 supported chains

---

### 6. Wallet Monitor

**Purpose:** Track wallet clusters, insider wallets, and coordinated trading patterns.

**Requirements:**
- **Wallet Clusters Section:**
  - Each cluster card shows:
    - Cluster name and ID
    - Number of wallets in cluster
    - Chain badge
    - Total combined balance
    - Activity level (HIGH/MEDIUM/LOW with color)
    - Suspicious score (0-100 gauge)
    - Last seen time
    - Tags (Coordinated Trading, Wash Trading, Same Funding Source, etc.)
  - Click cluster → expands to show individual wallet addresses
- **Insider Wallet Tracking:**
  - Table of known insider wallets
  - Real-time activity feed
  - Connection visualization between wallets (simple lines/graph)
- **Add Wallet:** Input field to add custom wallet address for monitoring
- **Export:** Button to export cluster data (shows toast "Feature coming soon")

---

### 7. Alerts System

**Purpose:** Centralized alert feed with severity-based filtering and staker-only gating.

**Requirements:**
- **Alert Types:**
  - 🚀 New Token Launch
  - ⚡ Volume Spike
  - 🐋 Whale Move
  - 🚫 Rug Warning
  - 💧 Liquidity Add/Remove
  - 🕵️ Insider Activity
- **Alert Card:** Each alert shows:
  - Severity badge (CRITICAL/HIGH/MEDIUM/LOW)
  - Alert type icon
  - Title and description
  - Chain badge
  - Timestamp
  - Related token symbol
  - Value involved
  - Read/unread state
- **Filters:** By severity, type, chain, read/unread
- **Staker Gate:** Banner at top showing "Connect wallet & stake OCH tokens to receive real-time alerts"
  - Shows locked state for non-stakers
  - Staking UI mockup (connect wallet button, stake amount input)
  - Toast notification on connect: "Wallet connection coming soon"

---

## Design System

### Color Palette

| Role | Color | OKLCH | Hex Approx |
|------|-------|-------|------------|
| **Background** | Deep charcoal-navy | `oklch(0.12 0.015 260)` | #0A0E17 |
| **Primary / Scan** | Electric cyan | `oklch(0.82 0.15 192)` | #00F0FF |
| **Warning** | Amber | `oklch(0.82 0.16 80)` | #FFB800 |
| **Danger / Rug** | Crimson | `oklch(0.65 0.24 18)` | #FF2D55 |
| **Safe / Verified** | Muted green | `oklch(0.75 0.18 155)` | #00E676 |
| **Card surface** | Slightly lighter navy | `oklch(0.15 0.015 260)` | #111827 |
| **Border** | Subtle navy | `oklch(0.25 0.015 260)` | #1E293B |
| **Text primary** | Light gray-blue | `oklch(0.92 0.01 250)` | #E8EDF5 |
| **Text muted** | Medium gray | `oklch(0.6 0.01 250)` | #6B7280 |

### Typography

| Role | Font | Weight | Style |
|------|------|--------|-------|
| **Headers** | JetBrains Mono | 600-700 | Uppercase, letter-spacing: 0.05em |
| **Body** | Space Grotesk | 400 | Normal |
| **Data/Numbers** | JetBrains Mono | 400-500 | Monospace alignment |
| **Labels** | JetBrains Mono | 300 | Uppercase, letter-spacing: 0.1em |

### Signature Visual Elements

1. **Scanning Line** — Horizontal cyan line sweeping vertically across the viewport (CSS animation)
2. **Hex Grid Background** — Subtle hexagonal pattern overlay on dark backgrounds (SVG pattern)
3. **Glow Effects** — Cyan/amber/crimson box-shadow glows on interactive elements
4. **Radar Ping** — Expanding circle animation for new data points
5. **Threat Level Badges** — Color-coded severity indicators on every data point

### Animation Guidelines

| Element | Animation | Duration |
|---------|-----------|----------|
| Page entry | Fade in + slight upward drift | 300ms |
| Card hover | Subtle glow border intensify | 200ms |
| Number updates | Count-up ticker animation | 500ms |
| Alerts | Slide from right + pulse | 400ms |
| Globe rotation | Continuous slow auto-rotate | Infinite |
| Scanning line | Vertical sweep | 4s loop |
| Data refresh | Brief pulse on updated values | 300ms |

---

## Data Sources & APIs

### Current (Mock Data)
All data is currently mocked with realistic values in `client/src/lib/data.ts`. The mock data layer is designed to be easily replaced with real API calls.

### Planned API Integrations

| API | Purpose | Chain Support | Free Tier |
|-----|---------|---------------|-----------|
| **DexScreener** | Token pairs, prices, volume, liquidity | All EVM + Solana | 60 req/min |
| **Birdeye** | Solana token analytics, whale tracking | Solana | Limited |
| **Helius** | Solana RPC, transaction parsing | Solana | 100K credits/mo |
| **Alchemy** | EVM chain data, token metadata | ETH, Base, Arb, Polygon | 300M CU/mo |
| **Moralis** | Cross-chain wallet data, token transfers | All | 25K CU/day |
| **GoPlus** | Token security audit API | All EVM + Solana | Free |
| **CoinGecko** | Price feeds, market data | All | 30 req/min |

### API Integration Pattern
```typescript
// Replace mock data with real API calls:
// client/src/lib/api.ts

export async function fetchNewTokens(chain: Chain): Promise<Token[]> {
  // DexScreener API: GET https://api.dexscreener.com/latest/dex/tokens/{address}
  // Transform response to Token[] type
}

export async function checkRugSafety(address: string, chain: Chain): Promise<RugCheckResult> {
  // GoPlus API: GET https://api.gopluslabs.io/api/v1/token_security/{chain_id}?contract_addresses={address}
  // Transform response to RugCheckResult type
}
```

---

## Getting Started

### Prerequisites
- Node.js 22+
- pnpm 10+

### Installation
```bash
git clone https://github.com/mihafalev8/onchain-hunter.git
cd onchain-hunter
pnpm install
```

### Development
```bash
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000)

### Build
```bash
pnpm build
```

---

## Roadmap

### Phase 1 — MVP Frontend (Current)
- [x] Project scaffold & design system
- [x] Dashboard layout with sidebar navigation
- [x] Mock data layer with all TypeScript types
- [ ] Landing page with hero section
- [ ] Dashboard (Command Center) with stats & charts
- [ ] Token Scanner with filtering & risk scoring
- [ ] Rug Checker with multi-factor analysis
- [ ] 3D Whale Globe Tracker
- [ ] Wallet Monitor with cluster detection
- [ ] Alerts feed with severity filtering

### Phase 2 — Real Data Integration
- [ ] DexScreener API integration for token data
- [ ] GoPlus API for rug checking
- [ ] Helius/Alchemy for on-chain data
- [ ] WebSocket connections for real-time updates
- [ ] Backend server for API proxying & caching

### Phase 3 — Web3 Features
- [ ] Wallet connection (Phantom, MetaMask, etc.)
- [ ] OCH token staking smart contract
- [ ] Staker-only alert gating
- [ ] Push notifications via Telegram/Discord bot

### Phase 4 — Advanced Analytics
- [ ] Machine learning rug detection model
- [ ] Wallet clustering algorithm (on-chain graph analysis)
- [ ] Historical pattern matching for volume spikes
- [ ] Cross-chain flow tracking
- [ ] Custom alert rule builder

---

## License

MIT

---

*Built with the precision of a tactical command center. Every pixel earns its place.*
