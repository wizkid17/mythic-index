import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Landing } from "@/pages/Landing";
import { LandingES } from "@/pages/LandingES";
import { ThankYou } from "@/pages/ThankYou";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/es" component={LandingES} />
      <Route path="/thank-you" component={() => <ThankYou lang="en" />} />
      <Route path="/es/thank-you" component={() => <ThankYou lang="es" />} />
      {/* Fallback to 404 */}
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
