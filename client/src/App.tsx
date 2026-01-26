import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/use-auth";
import { useEffect } from "react";

// Pages
import Landing from "@/pages/Landing";
import Dashboard from "@/pages/Dashboard";
import Resources from "@/pages/Resources";
import ResourceReader from "@/pages/ResourceReader";
import Tests from "@/pages/Tests";
import TestTaker from "@/pages/TestTaker";
import GPA from "@/pages/GPA";
import Housing from "@/pages/Housing";
import Subscription from "@/pages/Subscription";
import NotFound from "@/pages/not-found";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { user, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && !user) {
      setLocation("/");
    }
  }, [user, isLoading, setLocation]);

  if (isLoading) return null; // Or a loading spinner
  
  return user ? <Component /> : null;
}

function Router() {
  const { user, isLoading } = useAuth();

  return (
    <Switch>
      <Route path="/" component={isLoading ? () => null : (user ? Dashboard : Landing)} />
      
      {/* Protected Routes */}
      <Route path="/dashboard">
        <ProtectedRoute component={Dashboard} />
      </Route>
      <Route path="/resources">
        <ProtectedRoute component={Resources} />
      </Route>
      <Route path="/resources/:id">
        <ProtectedRoute component={ResourceReader} />
      </Route>
      <Route path="/tests">
        <ProtectedRoute component={Tests} />
      </Route>
      <Route path="/tests/:id">
        <ProtectedRoute component={TestTaker} />
      </Route>
      <Route path="/gpa">
        <ProtectedRoute component={GPA} />
      </Route>
      <Route path="/housing">
        <ProtectedRoute component={Housing} />
      </Route>
      <Route path="/subscribe">
        <ProtectedRoute component={Subscription} />
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
