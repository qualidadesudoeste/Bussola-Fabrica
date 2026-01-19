import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ScrollToTop } from "./components/ScrollToTop";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Welcome from "./pages/Welcome";
import Values from "./pages/Values";
import MakerExpress from "./pages/MakerExpress";
import Quality from "./pages/Quality";
import Roles from "./pages/Roles";
import Templates from "./pages/Templates";
import Tools from "./pages/Tools";
import Ceremonies from "./pages/Ceremonies";
import Guide from "./pages/Guide";
import FAQ from "./pages/FAQ";
import ManualQualidade from "./pages/ManualQualidade";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/welcome"} component={Welcome} />
      <Route path={"/values"} component={Values} />
      <Route path={"/maker-express"} component={MakerExpress} />
      <Route path={"/quality"} component={Quality} />
      <Route path={"/roles"} component={Roles} />
      <Route path={"/templates"} component={Templates} />
      <Route path={"/tools"} component={Tools} />
      <Route path={"/ceremonies"} component={Ceremonies} />
      <Route path={"/guide"} component={Guide} />
      <Route path={"/faq"} component={FAQ} />
      <Route path={"/manual-qualidade"} component={ManualQualidade} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <ScrollToTop />
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
