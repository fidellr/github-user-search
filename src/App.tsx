import { Toaster } from "sonner";
import { Home } from "@/pages/Home";
import { ErrorBoundary } from "@/components/ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <Home />
      <Toaster />
    </ErrorBoundary>
  );
}

export default App;
