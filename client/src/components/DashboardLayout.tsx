/*
 * Design: Tactical Command Center — Military-Grade Intelligence Aesthetic
 * Persistent sidebar navigation with chain status ticker and scanning line
 */
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Radar,
  ShieldAlert,
  Globe2,
  Wallet,
  Bell,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Activity,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { CHAINS } from "@/lib/data";

const navItems = [
  { path: "/dashboard", icon: LayoutDashboard, label: "COMMAND CENTER" },
  { path: "/scanner", icon: Radar, label: "TOKEN SCANNER" },
  { path: "/rug-checker", icon: ShieldAlert, label: "RUG CHECKER" },
  { path: "/whale-globe", icon: Globe2, label: "WHALE GLOBE" },
  { path: "/wallet-monitor", icon: Wallet, label: "WALLET MONITOR" },
  { path: "/alerts", icon: Bell, label: "ALERTS", badge: 4 },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background hex-grid-bg flex">
      {/* Scanning line effect */}
      <div className="scan-line" />

      {/* Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 64 : 240 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        className="fixed left-0 top-0 bottom-0 z-40 bg-sidebar border-r border-sidebar-border flex flex-col"
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-sidebar-border">
          <Link href="/">
            <div className="flex items-center gap-3 group">
              <div className="w-8 h-8 rounded-sm bg-primary/10 border border-primary/30 flex items-center justify-center glow-cyan-sm">
                <Crosshair className="w-5 h-5 text-cyan" />
              </div>
              <AnimatePresence>
                {!collapsed && (
                  <motion.div
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: "auto" }}
                    exit={{ opacity: 0, width: 0 }}
                    className="overflow-hidden whitespace-nowrap"
                  >
                    <span className="font-mono text-sm font-bold tracking-wider text-cyan">
                      OCH
                    </span>
                    <span className="font-mono text-xs text-muted-foreground ml-1">
                      v2.0
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-2 space-y-1">
          {navItems.map((item) => {
            const isActive = location === item.path;
            return (
              <Link key={item.path} href={item.path}>
                <motion.div
                  whileHover={{ x: 2 }}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-all relative group ${
                    isActive
                      ? "bg-primary/10 border border-primary/20 text-cyan"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-cyan rounded-r"
                    />
                  )}
                  <item.icon className={`w-5 h-5 shrink-0 ${isActive ? "text-cyan" : ""}`} />
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        className="font-mono text-xs tracking-wider overflow-hidden whitespace-nowrap"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {item.badge && !collapsed && (
                    <span className="ml-auto bg-crimson/20 text-crimson text-[10px] font-mono px-1.5 py-0.5 rounded">
                      {item.badge}
                    </span>
                  )}
                </motion.div>
              </Link>
            );
          })}
        </nav>

        {/* Chain Status */}
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="px-3 pb-3 space-y-1.5"
            >
              <div className="text-[10px] font-mono text-muted-foreground tracking-widest uppercase px-1 mb-2">
                Chain Status
              </div>
              {CHAINS.slice(0, 4).map((chain) => (
                <div
                  key={chain.id}
                  className="flex items-center gap-2 px-2 py-1 text-xs font-mono"
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                    style={{ backgroundColor: chain.color }}
                  />
                  <span className="text-muted-foreground">{chain.name}</span>
                  <Activity className="w-3 h-3 text-safe ml-auto" />
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="h-10 border-t border-sidebar-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </motion.aside>

      {/* Main content */}
      <main
        className="flex-1 transition-all duration-200"
        style={{ marginLeft: collapsed ? 64 : 240 }}
      >
        {/* Top status bar */}
        <div className="h-10 border-b border-border bg-background/80 backdrop-blur-sm flex items-center px-4 gap-6 sticky top-0 z-30">
          <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground">
            <div className="w-1.5 h-1.5 rounded-full bg-safe animate-pulse" />
            SYSTEM ONLINE
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="flex items-center gap-6 text-[10px] font-mono text-muted-foreground animate-marquee">
              <span>SOL: <span className="text-safe">$147.23 (+2.4%)</span></span>
              <span>ETH: <span className="text-safe">$3,892.45 (+1.8%)</span></span>
              <span>BNB: <span className="text-crimson">$612.30 (-0.5%)</span></span>
              <span>BTC: <span className="text-safe">$98,234.00 (+3.1%)</span></span>
              <span className="text-cyan">14,892 tokens scanned</span>
              <span className="text-amber">342 whales tracked</span>
              <span className="text-crimson">23 suspicious clusters</span>
            </div>
          </div>
          <div className="text-[10px] font-mono text-muted-foreground">
            {new Date().toLocaleTimeString("en-US", { hour12: false })} UTC
          </div>
        </div>

        {/* Page content */}
        <div className="p-4 lg:p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
