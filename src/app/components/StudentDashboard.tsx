import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Calendar, Clock, Plus, Heart, Lock, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { BottomNav } from "./BottomNav";
import { CalendarBookingModal } from "./CalendarBookingModal";
import { useAuth } from "../contexts/AuthContext";

interface Appointment {
  id: string;
  date: string;
  time: string;
  type: string;
  mode: "Face-to-face" | "Phone" | "Zoom";
  counsellor: string;
}

interface StudentDashboardProps {
  onBookAppointment: () => void;
  onViewCounsellorPortal: () => void;
  onViewAdminPortal?: () => void;
  onViewReferralPortal?: () => void;
}

function useConnectionStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);
  return isOnline;
}

const modeColors = {
  "Face-to-face": "bg-blue-50 text-blue-700 border-blue-200",
  "Phone": "bg-teal-50 text-teal-700 border-teal-200",
  "Zoom": "bg-indigo-50 text-indigo-700 border-indigo-200",
};

export function StudentDashboard({ onBookAppointment }: StudentDashboardProps) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isOnline = useConnectionStatus();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"home" | "bookings" | "notifications" | "profile">("home");

  const firstName = user?.fullName?.split(" ")[0] ?? "Student";

  const upcomingAppointments: Appointment[] = [
    {
      id: "1",
      date: "June 5, 2026",
      time: "10:00 AM",
      type: "Academic Guidance",
      mode: "Face-to-face",
      counsellor: "Dr. Mensah"
    },
    {
      id: "2",
      date: "June 10, 2026",
      time: "2:00 PM",
      type: "Career Planning",
      mode: "Zoom",
      counsellor: "Mrs. Amoah"
    }
  ];

  const monthDays = Array.from({ length: 30 }, (_, i) => i + 1);
  const bookedDates = [5, 10, 18, 25];
  const availableDates = [6, 7, 8, 11, 12, 13, 14, 15, 19, 20, 21, 22, 26, 27, 28, 29];

  const handleDateClick = (day: number) => {
    const clickedDate = new Date(2026, 5, day);
    setSelectedDate(clickedDate);
    setIsModalOpen(true);
  };

  const handleBookSession = (_mode: string) => {
    onBookAppointment();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Compact sticky nav bar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="flex items-center justify-between px-4 py-3 max-w-lg mx-auto">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#1e40af] rounded-xl flex items-center justify-center shadow-sm">
              <span className="text-white text-base font-bold" style={{ fontFamily: "var(--font-serif)" }}>U</span>
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold text-foreground tracking-tight">UBIDS</p>
              <p className="text-[10px] text-muted-foreground font-medium">Counselling Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${isOnline ? "bg-emerald-50 text-emerald-700" : "bg-orange-50 text-orange-700"}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isOnline ? "bg-emerald-500" : "bg-orange-500"}`} />
              {isOnline ? "Online" : "Offline"}
            </span>
          </div>
        </div>
      </header>

      {/* Hero / Welcome Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1e40af] via-[#1d4ed8] to-[#0891b2] text-white px-5 pt-8 pb-10">
        {/* Decorative ring elements */}
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 translate-x-16 -translate-y-16 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/5 -translate-x-8 translate-y-8 pointer-events-none" />

        <div className="relative max-w-lg mx-auto">
          <div className="flex items-center gap-1.5 mb-3">
            <Heart className="w-4 h-4 text-blue-200" />
            <p className="text-sm text-blue-100 font-medium">Your wellbeing matters</p>
          </div>

          <h1 className="text-2xl font-semibold leading-snug mb-3" style={{ fontFamily: "var(--font-serif)" }}>
            Welcome back, {firstName}.
          </h1>

          <p className="text-sm leading-relaxed text-blue-100 mb-6 max-w-sm">
            Taking this step is a meaningful commitment to your well-being. We are here to support you — in confidence, with care, at every stage of your journey.
          </p>

          {/* Privacy notice */}
          <div className="flex items-center gap-2 mb-6 bg-white/10 rounded-xl px-4 py-2.5 backdrop-blur-sm border border-white/10">
            <Lock className="w-4 h-4 shrink-0 text-blue-200" />
            <p className="text-xs text-blue-100 leading-relaxed">
              All sessions and conversations are strictly confidential.
            </p>
          </div>

          {/* CTA */}
          <Button
            onClick={onBookAppointment}
            className="w-full h-12 bg-white text-[#1e40af] hover:bg-blue-50 font-semibold shadow-lg border-0 transition-all duration-200"
          >
            <Plus className="w-4 h-4 mr-2" />
            Book a New Session
            <ChevronRight className="w-4 h-4 ml-auto opacity-60" />
          </Button>
        </div>
      </section>

      {/* Main Content */}
      <main className="px-4 pb-28 max-w-lg mx-auto">
        {/* Interactive Calendar Section */}
        <Card className="p-4 mt-5 mb-5 shadow-md border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-base text-foreground">June 2026</h2>
            <Calendar className="w-5 h-5 text-primary" />
          </div>

          <div className="grid grid-cols-7 gap-1.5 mb-2">
            {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
              <div key={i} className="text-center text-[11px] text-muted-foreground font-semibold uppercase tracking-wide">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {/* June 1, 2026 = Monday → offset 1 */}
            <div className="aspect-square" />
            {monthDays.map((day) => {
              const isBooked = bookedDates.includes(day);
              const isAvailable = availableDates.includes(day);
              const isToday = day === 5;
              const isClickable = isAvailable || isBooked;

              return (
                <button
                  key={day}
                  onClick={() => isClickable && handleDateClick(day)}
                  disabled={!isClickable}
                  className={`
                    aspect-square rounded-lg flex flex-col items-center justify-center text-sm relative transition-all duration-150
                    ${isToday ? "bg-[#1e40af] text-white font-bold shadow-md ring-2 ring-blue-300" : ""}
                    ${isBooked && !isToday ? "bg-blue-100 text-blue-900 font-semibold hover:bg-blue-200" : ""}
                    ${isAvailable && !isBooked && !isToday ? "text-foreground hover:bg-emerald-50 hover:ring-2 hover:ring-emerald-300 cursor-pointer" : ""}
                    ${!isBooked && !isToday && !isAvailable ? "text-muted-foreground opacity-40 cursor-default" : ""}
                  `}
                >
                  <span>{day}</span>
                  {isBooked && (
                    <div className="absolute bottom-1 w-1 h-1 rounded-full bg-[#1e40af]" />
                  )}
                  {isAvailable && !isBooked && (
                    <div className="absolute bottom-1 w-1 h-1 rounded-full bg-emerald-500" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex gap-5 mt-4 text-xs justify-center">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-[#1e40af] rounded-full" />
              <span className="text-muted-foreground">Booked</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-emerald-500 rounded-full" />
              <span className="text-muted-foreground">Available</span>
            </div>
          </div>

          <p className="text-xs text-center text-muted-foreground mt-3 bg-muted/60 py-2 px-3 rounded-lg">
            Tap a highlighted date to view available session times
          </p>
        </Card>

        {/* Upcoming Sessions */}
        <div className="mb-4">
          <h2 className="font-semibold text-sm uppercase tracking-widest text-muted-foreground mb-3">
            Upcoming Sessions
          </h2>
          <div className="space-y-3">
            {upcomingAppointments.map((apt) => (
              <Card key={apt.id} className="p-4 shadow-sm border-l-4 border-l-[#1e40af] hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-sm" style={{ fontFamily: "var(--font-serif)" }}>{apt.type}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{apt.counsellor}</p>
                  </div>
                  <Badge variant="outline" className={`text-xs ${modeColors[apt.mode]}`}>
                    {apt.mode}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mt-3 pt-2 border-t border-border">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {apt.date}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {apt.time}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Supportive footer note */}
        <p className="text-xs text-center text-muted-foreground py-4 px-6 leading-relaxed">
          UBIDS Counselling is a safe, confidential space. Reach out anytime — we are here for you.
        </p>
      </main>

      {/* Calendar Booking Modal */}
      {selectedDate && (
        <CalendarBookingModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          selectedDate={selectedDate}
          onBookSession={handleBookSession}
        />
      )}

      {/* Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          const routes = {
            home: "/dashboard",
            bookings: "/bookings",
            notifications: "/alerts",
            profile: "/profile"
          };
          navigate(routes[tab]);
        }}
      />
    </div>
  );
}
