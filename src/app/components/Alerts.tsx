import { useState } from "react";
import { useNavigate } from "react-router";
import { Bell, CheckCircle, Clock, AlertCircle, Info, X } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { BottomNav } from "./BottomNav";
import { Button } from "./ui/button";
import { ModernHeader } from "./ModernHeader";

interface Notification {
  id: string;
  type: "confirmation" | "reminder" | "referral" | "system";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export function Alerts() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"home" | "bookings" | "notifications" | "profile">("notifications");

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "confirmation",
      title: "Appointment Confirmed",
      message: "Your appointment with Dr. Mensah on June 5, 2026 at 10:00 AM has been confirmed.",
      timestamp: "2 hours ago",
      read: false
    },
    {
      id: "2",
      type: "reminder",
      title: "Upcoming Appointment Reminder",
      message: "You have an appointment tomorrow with Dr. Mensah at 10:00 AM. Please arrive 5 minutes early.",
      timestamp: "5 hours ago",
      read: false
    },
    {
      id: "3",
      type: "referral",
      title: "Referral Update",
      message: "Your referral from Prof. Asante has been processed. You can now book an appointment.",
      timestamp: "1 day ago",
      read: true
    },
    {
      id: "4",
      type: "system",
      title: "System Maintenance Notice",
      message: "The counselling portal will undergo maintenance on June 8, 2026 from 12:00 AM to 4:00 AM.",
      timestamp: "2 days ago",
      read: true
    },
    {
      id: "5",
      type: "confirmation",
      title: "Appointment Cancelled",
      message: "Your appointment on May 20, 2026 has been cancelled as requested.",
      timestamp: "5 days ago",
      read: true
    }
  ]);

  const handleTabChange = (tab: "home" | "bookings" | "notifications" | "profile") => {
    setActiveTab(tab);
    const routes = {
      home: "/dashboard",
      bookings: "/bookings",
      notifications: "/alerts",
      profile: "/profile"
    };
    navigate(routes[tab]);
  };

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "confirmation":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "reminder":
        return <Clock className="w-5 h-5 text-blue-600" />;
      case "referral":
        return <Info className="w-5 h-5 text-purple-600" />;
      case "system":
        return <AlertCircle className="w-5 h-5 text-orange-600" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "confirmation":
        return "border-l-green-600";
      case "reminder":
        return "border-l-blue-600";
      case "referral":
        return "border-l-purple-600";
      case "system":
        return "border-l-orange-600";
      default:
        return "border-l-gray-600";
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-background">
      <ModernHeader
        title="Notifications"
        subtitle={unreadCount > 0 ? `${unreadCount} unread messages` : "All caught up"}
      />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        {unreadCount > 0 && (
          <div className="mb-4">
            <Button
              variant="outline"
              onClick={markAllAsRead}
              className="w-full"
            >
              Mark All as Read
            </Button>
          </div>
        )}

        {notifications.length > 0 ? (
          <div className="space-y-3">
            {notifications.map((notification) => (
              <Card
                key={notification.id}
                className={`p-4 shadow-sm border-l-4 ${getNotificationColor(notification.type)} ${
                  !notification.read ? "bg-accent/5" : ""
                }`}
              >
                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    {getNotificationIcon(notification.type)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className={`font-medium ${!notification.read ? "text-foreground" : "text-muted-foreground"}`}>
                        {notification.title}
                      </h3>
                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="flex-shrink-0 text-muted-foreground hover:text-foreground"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-sm text-muted-foreground mb-2">
                      {notification.message}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {notification.timestamp}
                      </span>
                      {!notification.read && (
                        <button
                          onClick={() => markAsRead(notification.id)}
                          className="text-xs text-primary hover:underline"
                        >
                          Mark as read
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Bell className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-medium mb-2">No Notifications</h3>
            <p className="text-sm text-muted-foreground">
              You're all caught up! Notifications will appear here.
            </p>
          </div>
        )}
      </main>

      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
}
