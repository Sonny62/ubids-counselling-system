import { Home, Calendar, Bell, User } from "lucide-react";

interface BottomNavProps {
  activeTab: "home" | "bookings" | "notifications" | "profile";
  onTabChange: (tab: "home" | "bookings" | "notifications" | "profile") => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: "home" as const, icon: Home, label: "Home" },
    { id: "bookings" as const, icon: Calendar, label: "Bookings" },
    { id: "notifications" as const, icon: Bell, label: "Alerts" },
    { id: "profile" as const, icon: User, label: "Profile" }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border shadow-lg z-50">
      <div className="max-w-lg mx-auto px-2 py-2">
        <div className="flex justify-around items-center">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`
                  flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all min-w-16
                  ${isActive ? "text-primary bg-primary/10" : "text-muted-foreground hover:bg-muted"}
                `}
              >
                <Icon className={`w-5 h-5 ${isActive ? "fill-primary/20" : ""}`} />
                <span className="text-xs font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
