import { useState, useEffect } from "react";
import { User, Wifi, WifiOff } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { useAuth } from "../contexts/AuthContext";

interface ModernHeaderProps {
  title?: string;
  subtitle?: string;
}

export function ModernHeader({ title = "UBIDS", subtitle = "Counselling Portal" }: ModernHeaderProps) {
  const { user } = useAuth();
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white shadow-lg backdrop-blur-sm">
      <div className="flex items-center justify-between p-4 max-w-7xl mx-auto">
        {/* Brand Section */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-white/95 rounded-xl flex items-center justify-center shadow-md">
            <span className="text-blue-700 text-xl font-bold">U</span>
          </div>
          <div className="leading-tight">
            <h1 className="text-lg font-bold tracking-tight">{title}</h1>
            <p className="text-xs text-blue-100 font-medium">{subtitle}</p>
          </div>
        </div>

        {/* Status & Profile Section */}
        <div className="flex items-center gap-3">
          {/* Online/Offline Status Pill */}
          <Badge
            variant="secondary"
            className={`
              px-3 py-1.5 rounded-full font-medium text-xs shadow-sm
              ${isOnline
                ? "bg-green-500 text-white hover:bg-green-500"
                : "bg-orange-500 text-white hover:bg-orange-500"
              }
            `}
          >
            {isOnline ? (
              <div className="flex items-center gap-1.5">
                <Wifi className="w-3.5 h-3.5" />
                <span>Online</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <WifiOff className="w-3.5 h-3.5" />
                <span>Offline</span>
              </div>
            )}
          </Badge>

          {/* User Avatar */}
          <Avatar className="w-10 h-10 bg-white/20 ring-2 ring-white/30 backdrop-blur-sm">
            <User className="w-5 h-5 text-white" />
          </Avatar>
        </div>
      </div>

      {/* Optional: User info bar for mobile */}
      {user && (
        <div className="px-4 pb-3 border-t border-white/10 pt-2">
          <p className="text-xs text-blue-100">
            Welcome, <span className="font-semibold text-white">{user.fullName}</span>
          </p>
        </div>
      )}
    </header>
  );
}
