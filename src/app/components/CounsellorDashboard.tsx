import { useState, useEffect } from "react";
import { Clock, User, Users, AlertCircle, Sparkles, FileBarChart, Calendar as CalendarIcon, TrendingUp, Download, Wifi, WifiOff, BarChart2, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { CounsellorAvailabilityModal } from "./CounsellorAvailabilityModal";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface Appointment {
  id: string;
  time: string;
  student: string;
  studentId: string;
  type: string;
  mode: "Face-to-face" | "Phone" | "Zoom";
}

interface WaitingStudent {
  id: string;
  name: string;
  studentId: string;
  reason: string;
  timeWaiting: string;
  priority: "High" | "Medium" | "Low";
  isReferred: boolean;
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

export function CounsellorDashboard() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [availabilityModalOpen, setAvailabilityModalOpen] = useState(false);
  const [reportPeriod, setReportPeriod] = useState("monthly");
  const isOnline = useConnectionStatus();

  const todayAppointments: Appointment[] = [
    {
      id: "1",
      time: "9:00 AM",
      student: "Kwame A.",
      studentId: "UEB/2024/001",
      type: "Academic Guidance",
      mode: "Face-to-face"
    },
    {
      id: "2",
      time: "10:00 AM",
      student: "Akosua M.",
      studentId: "UEB/2024/045",
      type: "Career Planning",
      mode: "Zoom"
    }
  ];

  const [waitingRoom] = useState<WaitingStudent[]>([
    {
      id: "w1",
      name: "David O.",
      studentId: "UEB/2022/111",
      reason: "Referred by Lecturer — Missing Classes",
      timeWaiting: "15 mins",
      priority: "High",
      isReferred: true
    },
    {
      id: "w2",
      name: "Sarah T.",
      studentId: "UEB/2023/202",
      reason: "Course Selection Anxiety",
      timeWaiting: "5 mins",
      priority: "Medium",
      isReferred: false
    }
  ]);

  const handleDateClick = (day: number) => {
    const clickedDate = new Date(2026, 5, day);
    setSelectedDate(clickedDate);
    setAvailabilityModalOpen(true);
  };

  const monthDays = Array.from({ length: 30 }, (_, i) => i + 1);

  const reportStats: Record<string, { sessions: number; completed: number; referred: number }> = {
    daily: { sessions: 4, completed: 3, referred: 1 },
    weekly: { sessions: 18, completed: 15, referred: 4 },
    monthly: { sessions: 24, completed: 18, referred: 7 },
    yearly: { sessions: 187, completed: 162, referred: 43 },
  };

  const stats = reportStats[reportPeriod];

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50/60 to-background">
      {/* Teal-themed Counsellor Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-[#0f766e] via-[#0d9488] to-[#0891b2] text-white shadow-lg">
        <div className="flex items-center justify-between px-4 py-3.5 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center border border-white/20">
              <span className="text-white text-lg font-bold" style={{ fontFamily: "var(--font-serif)" }}>U</span>
            </div>
            <div className="leading-tight">
              <h1 className="text-base font-bold tracking-tight">Counsellor Portal</h1>
              <p className="text-xs text-teal-100 font-medium">Dr. Mensah · UBIDS Counselling</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${isOnline ? "bg-emerald-500/20 text-emerald-100 border border-emerald-400/30" : "bg-orange-500/20 text-orange-100 border border-orange-400/30"}`}>
              {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              {isOnline ? "Online" : "Offline"}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content — Centered Container */}
      <main className="px-4 py-6 max-w-6xl mx-auto space-y-6">

        {/* Stats Overview — centered grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          <Card className="p-5 bg-gradient-to-br from-teal-600 to-teal-700 text-white shadow-lg border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium opacity-85 mb-1 uppercase tracking-wide">Today&apos;s Sessions</p>
                <p className="text-4xl font-bold">{todayAppointments.length}</p>
              </div>
              <CalendarIcon className="w-10 h-10 opacity-70" />
            </div>
          </Card>

          <Card className="p-5 bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-lg border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium opacity-85 mb-1 uppercase tracking-wide">Waiting Room</p>
                <p className="text-4xl font-bold">{waitingRoom.length}</p>
              </div>
              <Users className="w-10 h-10 opacity-70" />
            </div>
          </Card>

          <Card className="p-5 bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium opacity-85 mb-1 uppercase tracking-wide">This Month</p>
                <p className="text-4xl font-bold">24</p>
              </div>
              <TrendingUp className="w-10 h-10 opacity-70" />
            </div>
          </Card>
        </div>

        {/* Reporting & Analytics — prominent top widget */}
        <Card className="p-6 shadow-xl border-2 border-teal-100 bg-gradient-to-br from-teal-50 to-white max-w-3xl mx-auto">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-9 h-9 bg-teal-600 rounded-lg flex items-center justify-center">
              <FileBarChart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-base text-foreground">Reporting &amp; Analytics</h2>
              <p className="text-xs text-muted-foreground">Session statistics and performance overview</p>
            </div>
          </div>

          <div className="mb-4">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 block">Report Period</label>
            <Select value={reportPeriod} onValueChange={setReportPeriod}>
              <SelectTrigger className="w-full bg-white border-teal-200 focus:ring-teal-400">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily Summary</SelectItem>
                <SelectItem value="weekly">Weekly Report</SelectItem>
                <SelectItem value="monthly">Monthly Analysis</SelectItem>
                <SelectItem value="yearly">Yearly Overview</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-teal-100 text-center">
              <BarChart2 className="w-4 h-4 text-teal-600 mx-auto mb-1" />
              <p className="text-2xl font-bold text-teal-700">{stats.sessions}</p>
              <p className="text-[10px] text-muted-foreground leading-snug mt-0.5">Sessions</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-emerald-100 text-center">
              <CheckCircle className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
              <p className="text-2xl font-bold text-emerald-700">{stats.completed}</p>
              <p className="text-[10px] text-muted-foreground leading-snug mt-0.5">Completed</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-indigo-100 text-center">
              <Users className="w-4 h-4 text-indigo-600 mx-auto mb-1" />
              <p className="text-2xl font-bold text-indigo-700">{stats.referred}</p>
              <p className="text-[10px] text-muted-foreground leading-snug mt-0.5">Referrals</p>
            </div>
          </div>

          <Button className="w-full bg-teal-600 hover:bg-teal-700 h-11 font-semibold shadow-md">
            <Download className="w-4 h-4 mr-2" />
            Generate &amp; Download Report
          </Button>
        </Card>

        {/* Two-column content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">

          {/* Left Column */}
          <div className="space-y-6">
            {/* Virtual Waiting Room */}
            <Card className="p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-base flex items-center gap-2">
                  <Users className="w-5 h-5 text-amber-600" />
                  Virtual Waiting Room
                </h2>
                <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100 border border-amber-200">
                  {waitingRoom.length} waiting
                </Badge>
              </div>

              {waitingRoom.length === 0 ? (
                <div className="p-8 text-center bg-muted/50 rounded-xl border-2 border-dashed border-muted-foreground/20">
                  <p className="text-muted-foreground text-sm">Waiting room is empty</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {waitingRoom.map((student) => (
                    <Card
                      key={student.id}
                      className={`p-4 border-l-4 shadow-sm ${student.priority === "High" ? "border-l-red-500" : "border-l-amber-400"}`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-semibold text-sm">{student.name}</h3>
                            {student.isReferred && (
                              <Badge variant="outline" className="text-[10px] bg-indigo-50 text-indigo-700 border-indigo-200 px-1.5 py-0">
                                Referred
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">{student.studentId}</p>
                        </div>
                        <Badge
                          variant="outline"
                          className={`text-xs shrink-0 ${student.priority === "High"
                            ? "text-red-600 border-red-200 bg-red-50"
                            : "text-amber-600 border-amber-200 bg-amber-50"}`}
                        >
                          {student.priority}
                        </Badge>
                      </div>

                      <div className="bg-muted/60 p-3 rounded-lg my-3">
                        <p className="text-xs flex items-start gap-2 text-muted-foreground">
                          <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-amber-500" />
                          {student.reason}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-border">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Clock className="w-3.5 h-3.5" />
                          {student.timeWaiting}
                        </div>
                        <Button size="sm" className="bg-teal-600 hover:bg-teal-700 h-8 text-xs px-4">
                          Start Session
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </Card>

            {/* AI Case Assistant */}
            <Card className="p-6 shadow-lg border-2 border-indigo-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h2 className="font-semibold text-sm">AI Case Assistant</h2>
                  <p className="text-xs text-muted-foreground">Next session preparation</p>
                </div>
              </div>
              <div className="bg-indigo-50 p-4 rounded-xl mb-4 border border-indigo-100">
                <h3 className="font-semibold text-sm mb-3 text-indigo-900">Kwame A. — 9:00 AM Today</h3>
                <div className="space-y-2 text-xs text-indigo-800">
                  <div className="flex justify-between">
                    <span className="opacity-70">Student ID</span>
                    <span className="font-medium">UEB/2024/001</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-70">Session type</span>
                    <span className="font-medium">Academic Guidance</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-70">Prior sessions</span>
                    <span className="font-medium">3 sessions on record</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Key Concerns</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="text-xs">Course selection anxiety</Badge>
                  <Badge variant="outline" className="text-xs">Time management</Badge>
                  <Badge variant="outline" className="text-xs">Academic performance</Badge>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Scheduled Today */}
            <Card className="p-6 shadow-lg">
              <h2 className="font-semibold text-base mb-4 flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-teal-600" />
                Scheduled Today
              </h2>
              <div className="space-y-3">
                {todayAppointments.map((apt) => (
                  <Card key={apt.id} className="p-4 bg-muted/30 border shadow-sm">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-teal-100 rounded-full flex items-center justify-center shrink-0">
                          <User className="w-4 h-4 text-teal-700" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm">{apt.student}</h3>
                          <p className="text-xs text-muted-foreground">{apt.studentId}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-teal-50 text-teal-700 border-teal-200">{apt.time}</Badge>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="secondary" className="text-xs">{apt.type}</Badge>
                      <Badge variant="outline" className="text-xs">{apt.mode}</Badge>
                    </div>
                    <Button size="sm" className="w-full bg-teal-600 hover:bg-teal-700 h-9">
                      Begin Session
                    </Button>
                  </Card>
                ))}
              </div>
            </Card>

            {/* Availability Calendar */}
            <Card className="p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-base">June 2026</h2>
                <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">Set availability</span>
              </div>

              <div className="grid grid-cols-7 gap-1.5 mb-2">
                {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
                  <div key={i} className="text-center text-[10px] text-muted-foreground font-semibold uppercase tracking-wide">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {/* June 1 = Monday → offset 1 */}
                <div className="aspect-square" />
                {monthDays.map((day) => {
                  const isToday = day === 5;
                  return (
                    <button
                      key={day}
                      onClick={() => handleDateClick(day)}
                      className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium transition-all duration-150
                        ${isToday
                          ? "bg-teal-600 text-white font-bold shadow-md"
                          : "hover:bg-teal-50 hover:ring-2 hover:ring-teal-300 text-foreground"
                        }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-center text-muted-foreground mt-4 bg-muted/60 py-2 px-3 rounded-lg leading-relaxed">
                Tap any date to toggle availability for Face-to-Face, Phone, or Online sessions
              </p>
            </Card>
          </div>
        </div>
      </main>

      {/* Availability Modal */}
      {selectedDate && (
        <CounsellorAvailabilityModal
          isOpen={availabilityModalOpen}
          onClose={() => setAvailabilityModalOpen(false)}
          selectedDate={selectedDate}
        />
      )}
    </div>
  );
}
