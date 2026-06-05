import { ThemeProvider } from "next-themes";
import { Toaster } from "./components/ui/sonner";
import { RouterProvider } from "react-router";
import { router } from "./routes";
import { AuthProvider } from "./contexts/AuthContext";

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <AuthProvider>
        <div className="size-full bg-background">
          <RouterProvider router={router} />
          <Toaster />
        </div>
      </AuthProvider>
    </ThemeProvider>
  );
}
