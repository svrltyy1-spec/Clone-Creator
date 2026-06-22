import { Route, Switch } from "wouter";
import { useAuth } from "@workspace/replit-auth-web";
import Home from "./pages/Home";
import Orders from "./pages/Orders";
import Admin from "./pages/Admin";
import NotFound from "./pages/not-found";

export default function App() {
  const { isLoading } = useAuth();

  if (isLoading) {
    return (
      <div style={{ minHeight: "100vh", background: "#fff9e0", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: "Nunito, sans-serif", fontWeight: 800, fontSize: 20, color: "#111" }}>Loading...</div>
      </div>
    );
  }

  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/orders" component={Orders} />
      <Route path="/admin" component={Admin} />
      <Route component={NotFound} />
    </Switch>
  );
}
