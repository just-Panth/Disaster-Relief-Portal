import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";
import { SidebarProvider } from "./context/SidebarContext";

function App() {
  return (
    <SidebarProvider>
      <Navbar />
      <AppRoutes />
    </SidebarProvider>
  );
}

export default App;
