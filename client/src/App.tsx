import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import DashboardLayout from "./components/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import TokenScanner from "./pages/TokenScanner";
import RugChecker from "./pages/RugChecker";
import WhaleGlobe from "./pages/WhaleGlobe";
import WalletMonitor from "./pages/WalletMonitor";
import Alerts from "./pages/Alerts";
import Home from "./pages/Home";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dashboard" component={() => <DashboardLayout><Dashboard /></DashboardLayout>} />
      <Route path="/scanner" component={() => <DashboardLayout><TokenScanner /></DashboardLayout>} />
      <Route path="/rug-checker" component={() => <DashboardLayout><RugChecker /></DashboardLayout>} />
      <Route path="/whale-globe" component={() => <DashboardLayout><WhaleGlobe /></DashboardLayout>} />
      <Route path="/wallet-monitor" component={() => <DashboardLayout><WalletMonitor /></DashboardLayout>} />
      <Route path="/alerts" component={() => <DashboardLayout><Alerts /></DashboardLayout>} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
