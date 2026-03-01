// Design: Tactical Command Center — Military-Grade Intelligence Aesthetic
// All mock data simulates real on-chain analytics data

export type Chain = 'solana' | 'ethereum' | 'bsc' | 'base' | 'arbitrum' | 'polygon';

export interface Token {
  id: string;
  name: string;
  symbol: string;
  chain: Chain;
  address: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  liquidity: number;
  marketCap: number;
  holders: number;
  launchTime: string;
  launchpad: string;
  riskScore: number; // 0-100, higher = more risky
  isNew: boolean;
  volumeSpike: boolean;
}

export interface WhaleWallet {
  address: string;
  chain: Chain;
  label: string;
  balance: number;
  lastActivity: string;
  lat: number;
  lng: number;
  txCount24h: number;
  profitLoss: number;
  tags: string[];
}

export interface WhaleTransaction {
  id: string;
  from: WhaleWallet;
  to: { lat: number; lng: number; label: string };
  amount: number;
  token: string;
  chain: Chain;
  timestamp: string;
  type: 'buy' | 'sell' | 'transfer';
}

export interface RugCheckResult {
  tokenAddress: string;
  tokenName: string;
  chain: Chain;
  overallScore: number; // 0-100, higher = safer
  checks: {
    name: string;
    status: 'safe' | 'warning' | 'danger';
    detail: string;
    weight: number;
  }[];
  liquidityLocked: boolean;
  lockDuration: string;
  ownershipRenounced: boolean;
  topHolderConcentration: number;
  honeypotRisk: boolean;
  mintFunction: boolean;
  proxyContract: boolean;
}

export interface WalletCluster {
  id: string;
  name: string;
  wallets: string[];
  chain: Chain;
  totalBalance: number;
  activity: 'high' | 'medium' | 'low';
  suspiciousScore: number;
  lastSeen: string;
  tags: string[];
}

export interface Alert {
  id: string;
  type: 'new_token' | 'volume_spike' | 'whale_move' | 'rug_warning' | 'liquidity_add' | 'insider_activity';
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  chain: Chain;
  timestamp: string;
  read: boolean;
  tokenSymbol?: string;
  value?: number;
}

export const CHAINS: { id: Chain; name: string; color: string; icon: string }[] = [
  { id: 'solana', name: 'Solana', color: '#9945FF', icon: '◎' },
  { id: 'ethereum', name: 'Ethereum', color: '#627EEA', icon: 'Ξ' },
  { id: 'bsc', name: 'BSC', color: '#F3BA2F', icon: '⬡' },
  { id: 'base', name: 'Base', color: '#0052FF', icon: '◆' },
  { id: 'arbitrum', name: 'Arbitrum', color: '#28A0F0', icon: '◇' },
  { id: 'polygon', name: 'Polygon', color: '#8247E5', icon: '⬢' },
];

// Mock token data
export const mockTokens: Token[] = [
  {
    id: '1', name: 'PepeCoin', symbol: 'PEPE2', chain: 'solana',
    address: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    price: 0.0000234, priceChange24h: 847.5, volume24h: 2340000,
    liquidity: 890000, marketCap: 4500000, holders: 3420,
    launchTime: '2026-03-01T18:30:00Z', launchpad: 'Pump.fun',
    riskScore: 72, isNew: true, volumeSpike: true,
  },
  {
    id: '2', name: 'MoonDog', symbol: 'MDOG', chain: 'ethereum',
    address: '0x1234567890abcdef1234567890abcdef12345678',
    price: 0.00156, priceChange24h: 234.2, volume24h: 5670000,
    liquidity: 2100000, marketCap: 12000000, holders: 8900,
    launchTime: '2026-03-01T16:00:00Z', launchpad: 'Uniswap V3',
    riskScore: 45, isNew: true, volumeSpike: false,
  },
  {
    id: '3', name: 'SafeYield', symbol: 'SYLD', chain: 'bsc',
    address: '0xabcdef1234567890abcdef1234567890abcdef12',
    price: 0.0892, priceChange24h: -12.4, volume24h: 890000,
    liquidity: 3400000, marketCap: 8900000, holders: 12300,
    launchTime: '2026-02-28T12:00:00Z', launchpad: 'PancakeSwap',
    riskScore: 23, isNew: false, volumeSpike: false,
  },
  {
    id: '4', name: 'AlphaBot', symbol: 'ABOT', chain: 'base',
    address: '0x9876543210fedcba9876543210fedcba98765432',
    price: 0.456, priceChange24h: 56.7, volume24h: 12400000,
    liquidity: 5600000, marketCap: 34000000, holders: 23400,
    launchTime: '2026-02-27T08:00:00Z', launchpad: 'Aerodrome',
    riskScore: 18, isNew: false, volumeSpike: true,
  },
  {
    id: '5', name: 'RugPull Token', symbol: 'RUGX', chain: 'solana',
    address: '5xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    price: 0.0000001, priceChange24h: -98.7, volume24h: 12000,
    liquidity: 500, marketCap: 1200, holders: 45,
    launchTime: '2026-03-01T19:00:00Z', launchpad: 'Pump.fun',
    riskScore: 96, isNew: true, volumeSpike: false,
  },
  {
    id: '6', name: 'NeuralSwap', symbol: 'NSWP', chain: 'arbitrum',
    address: '0xfedcba9876543210fedcba9876543210fedcba98',
    price: 1.23, priceChange24h: 12.3, volume24h: 8900000,
    liquidity: 12000000, marketCap: 89000000, holders: 45600,
    launchTime: '2026-02-25T10:00:00Z', launchpad: 'Camelot',
    riskScore: 12, isNew: false, volumeSpike: false,
  },
  {
    id: '7', name: 'DegenApe', symbol: 'DAPE', chain: 'solana',
    address: '3xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    price: 0.00789, priceChange24h: 1234.5, volume24h: 45000000,
    liquidity: 890000, marketCap: 7800000, holders: 6700,
    launchTime: '2026-03-01T20:00:00Z', launchpad: 'Raydium',
    riskScore: 67, isNew: true, volumeSpike: true,
  },
  {
    id: '8', name: 'ZeroGravity', symbol: 'ZGRAV', chain: 'polygon',
    address: '0x1111222233334444555566667777888899990000',
    price: 0.0234, priceChange24h: -5.6, volume24h: 1200000,
    liquidity: 4500000, marketCap: 23000000, holders: 18900,
    launchTime: '2026-02-26T14:00:00Z', launchpad: 'QuickSwap',
    riskScore: 28, isNew: false, volumeSpike: false,
  },
];

// Mock whale wallets with geographic locations
export const mockWhaleWallets: WhaleWallet[] = [
  { address: '7xKXtg...sgAsU', chain: 'solana', label: 'Whale Alpha', balance: 45000000, lastActivity: '2m ago', lat: 40.7128, lng: -74.006, txCount24h: 34, profitLoss: 2340000, tags: ['Smart Money', 'Early Buyer'] },
  { address: '0x1234...5678', chain: 'ethereum', label: 'DeFi Whale', balance: 120000000, lastActivity: '5m ago', lat: 51.5074, lng: -0.1278, txCount24h: 12, profitLoss: -890000, tags: ['Institutional', 'LP Provider'] },
  { address: '0xabcd...ef12', chain: 'bsc', label: 'BSC Insider', balance: 8900000, lastActivity: '12m ago', lat: 1.3521, lng: 103.8198, txCount24h: 56, profitLoss: 567000, tags: ['Insider', 'High Frequency'] },
  { address: '0x9876...5432', chain: 'base', label: 'Base Builder', balance: 23000000, lastActivity: '1h ago', lat: 37.7749, lng: -122.4194, txCount24h: 8, profitLoss: 1200000, tags: ['Builder', 'VC Linked'] },
  { address: '0xfedc...ba98', chain: 'arbitrum', label: 'Arb Sniper', balance: 67000000, lastActivity: '30s ago', lat: 35.6762, lng: 139.6503, txCount24h: 89, profitLoss: 4500000, tags: ['Sniper', 'MEV'] },
  { address: '0x1111...0000', chain: 'polygon', label: 'Poly Farmer', balance: 12000000, lastActivity: '3h ago', lat: 19.076, lng: 72.8777, txCount24h: 23, profitLoss: -120000, tags: ['Yield Farmer'] },
  { address: '4xKXtg...AsU2', chain: 'solana', label: 'SOL Degen', balance: 34000000, lastActivity: '1m ago', lat: 48.8566, lng: 2.3522, txCount24h: 67, profitLoss: 8900000, tags: ['Degen', 'Pump.fun Regular'] },
  { address: '0x2222...3333', chain: 'ethereum', label: 'ETH OG', balance: 890000000, lastActivity: '15m ago', lat: 22.3193, lng: 114.1694, txCount24h: 5, profitLoss: 12000000, tags: ['OG', 'Diamond Hands'] },
  { address: '0x4444...5555', chain: 'bsc', label: 'Binance Linked', balance: 56000000, lastActivity: '45m ago', lat: -33.8688, lng: 151.2093, txCount24h: 15, profitLoss: 340000, tags: ['CEX Linked', 'Market Maker'] },
  { address: '0x6666...7777', chain: 'ethereum', label: 'NFT Whale', balance: 230000000, lastActivity: '8m ago', lat: 25.2048, lng: 55.2708, txCount24h: 3, profitLoss: -2300000, tags: ['NFT', 'Collector'] },
];

// Mock whale transactions for globe arcs
export const mockWhaleTransactions: WhaleTransaction[] = [
  { id: '1', from: mockWhaleWallets[0], to: { lat: 51.5074, lng: -0.1278, label: 'London DEX' }, amount: 2500000, token: 'SOL', chain: 'solana', timestamp: '2m ago', type: 'sell' },
  { id: '2', from: mockWhaleWallets[1], to: { lat: 35.6762, lng: 139.6503, label: 'Tokyo Exchange' }, amount: 12000000, token: 'ETH', chain: 'ethereum', timestamp: '5m ago', type: 'transfer' },
  { id: '3', from: mockWhaleWallets[4], to: { lat: 40.7128, lng: -74.006, label: 'NY Wallet' }, amount: 890000, token: 'ARB', chain: 'arbitrum', timestamp: '8m ago', type: 'buy' },
  { id: '4', from: mockWhaleWallets[2], to: { lat: 22.3193, lng: 114.1694, label: 'HK Wallet' }, amount: 4500000, token: 'BNB', chain: 'bsc', timestamp: '12m ago', type: 'sell' },
  { id: '5', from: mockWhaleWallets[6], to: { lat: 37.7749, lng: -122.4194, label: 'SF Wallet' }, amount: 7800000, token: 'SOL', chain: 'solana', timestamp: '15m ago', type: 'buy' },
  { id: '6', from: mockWhaleWallets[7], to: { lat: 48.8566, lng: 2.3522, label: 'Paris DEX' }, amount: 34000000, token: 'ETH', chain: 'ethereum', timestamp: '20m ago', type: 'transfer' },
];

// Mock rug check result
export const mockRugCheck: RugCheckResult = {
  tokenAddress: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
  tokenName: 'PepeCoin',
  chain: 'solana',
  overallScore: 34,
  checks: [
    { name: 'Liquidity Lock', status: 'danger', detail: 'No liquidity lock detected', weight: 25 },
    { name: 'Ownership', status: 'warning', detail: 'Owner holds 45% of supply', weight: 20 },
    { name: 'Contract Verified', status: 'safe', detail: 'Source code verified on explorer', weight: 15 },
    { name: 'Honeypot Check', status: 'safe', detail: 'Sell function works correctly', weight: 20 },
    { name: 'Mint Function', status: 'danger', detail: 'Unlimited mint function detected', weight: 15 },
    { name: 'Proxy Contract', status: 'safe', detail: 'No proxy pattern detected', weight: 5 },
  ],
  liquidityLocked: false,
  lockDuration: 'N/A',
  ownershipRenounced: false,
  topHolderConcentration: 67.8,
  honeypotRisk: false,
  mintFunction: true,
  proxyContract: false,
};

// Mock wallet clusters
export const mockWalletClusters: WalletCluster[] = [
  { id: '1', name: 'Cluster Alpha', wallets: ['7xKXtg...sgAsU', '4xKXtg...AsU2', '3xKXtg...AsU3'], chain: 'solana', totalBalance: 89000000, activity: 'high', suspiciousScore: 78, lastSeen: '2m ago', tags: ['Coordinated Trading', 'Same Funding Source'] },
  { id: '2', name: 'ETH Syndicate', wallets: ['0x1234...5678', '0x2222...3333', '0x6666...7777'], chain: 'ethereum', totalBalance: 1240000000, activity: 'medium', suspiciousScore: 45, lastSeen: '15m ago', tags: ['Institutional', 'Shared Deployer'] },
  { id: '3', name: 'BSC Ring', wallets: ['0xabcd...ef12', '0x4444...5555'], chain: 'bsc', totalBalance: 64900000, activity: 'high', suspiciousScore: 89, lastSeen: '5m ago', tags: ['Wash Trading', 'Circular Transfers'] },
  { id: '4', name: 'Base Builders', wallets: ['0x9876...5432', '0x8888...9999'], chain: 'base', totalBalance: 34000000, activity: 'low', suspiciousScore: 22, lastSeen: '2h ago', tags: ['VC Linked', 'Protocol Team'] },
];

// Mock alerts
export const mockAlerts: Alert[] = [
  { id: '1', type: 'volume_spike', severity: 'critical', title: 'Massive Volume Spike Detected', description: 'DAPE volume surged 12,345% in 15 minutes on Raydium. Whale accumulation pattern detected.', chain: 'solana', timestamp: '30s ago', read: false, tokenSymbol: 'DAPE', value: 45000000 },
  { id: '2', type: 'rug_warning', severity: 'critical', title: 'Potential Rug Pull Alert', description: 'RUGX liquidity dropped 98% in 2 minutes. Developer wallet sold entire holdings.', chain: 'solana', timestamp: '2m ago', read: false, tokenSymbol: 'RUGX', value: 500 },
  { id: '3', type: 'whale_move', severity: 'high', title: 'Whale Transfer Detected', description: 'ETH OG wallet moved $34M ETH to Paris DEX. Possible large sell incoming.', chain: 'ethereum', timestamp: '20m ago', read: false, tokenSymbol: 'ETH', value: 34000000 },
  { id: '4', type: 'new_token', severity: 'medium', title: 'New Token Launch', description: 'PepeCoin launched on Pump.fun with $890K initial liquidity. 3,420 holders in first hour.', chain: 'solana', timestamp: '1h ago', read: true, tokenSymbol: 'PEPE2', value: 890000 },
  { id: '5', type: 'insider_activity', severity: 'high', title: 'Insider Wallet Activity', description: 'BSC Ring cluster executed 23 coordinated buys of SYLD in 5 minutes.', chain: 'bsc', timestamp: '45m ago', read: false, tokenSymbol: 'SYLD', value: 2300000 },
  { id: '6', type: 'liquidity_add', severity: 'medium', title: 'Large Liquidity Addition', description: 'AlphaBot added $5.6M liquidity on Aerodrome. Pool depth increased 340%.', chain: 'base', timestamp: '2h ago', read: true, tokenSymbol: 'ABOT', value: 5600000 },
  { id: '7', type: 'whale_move', severity: 'low', title: 'Whale Accumulation', description: 'Arb Sniper accumulated $890K worth of NSWP over 24 hours.', chain: 'arbitrum', timestamp: '3h ago', read: true, tokenSymbol: 'NSWP', value: 890000 },
  { id: '8', type: 'volume_spike', severity: 'high', title: 'Unusual Volume Pattern', description: 'MDOG showing 234% volume increase with decreasing price. Possible distribution phase.', chain: 'ethereum', timestamp: '4h ago', read: true, tokenSymbol: 'MDOG', value: 5670000 },
];

// Dashboard stats
export const dashboardStats = {
  tokensScanned: 14892,
  activeWhales: 342,
  rugsPrevented: 89,
  alertsSent: 1247,
  totalVolume24h: 892000000,
  newTokens24h: 456,
  suspiciousClusters: 23,
  chainActivity: [
    { chain: 'solana', tokens: 4521, volume: 234000000 },
    { chain: 'ethereum', tokens: 3892, volume: 345000000 },
    { chain: 'bsc', tokens: 2890, volume: 123000000 },
    { chain: 'base', tokens: 1987, volume: 89000000 },
    { chain: 'arbitrum', tokens: 1102, volume: 67000000 },
    { chain: 'polygon', tokens: 500, volume: 34000000 },
  ],
};

// Helper functions
export function formatNumber(num: number): string {
  if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `$${(num / 1e3).toFixed(1)}K`;
  return `$${num.toFixed(2)}`;
}

export function formatCompact(num: number): string {
  if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
  if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
  return num.toString();
}

export function getRiskColor(score: number): string {
  if (score >= 75) return 'text-crimson';
  if (score >= 50) return 'text-amber';
  return 'text-safe';
}

export function getRiskBorderColor(score: number): string {
  if (score >= 75) return 'border-crimson';
  if (score >= 50) return 'border-amber';
  return 'border-safe';
}

export function getRiskLabel(score: number): string {
  if (score >= 75) return 'HIGH RISK';
  if (score >= 50) return 'MEDIUM RISK';
  if (score >= 25) return 'LOW RISK';
  return 'SAFE';
}

export function getSeverityColor(severity: string): string {
  switch (severity) {
    case 'critical': return 'text-crimson';
    case 'high': return 'text-amber';
    case 'medium': return 'text-cyan';
    case 'low': return 'text-muted-foreground';
    default: return 'text-foreground';
  }
}

export function getChainColor(chain: Chain): string {
  return CHAINS.find(c => c.id === chain)?.color || '#ffffff';
}
