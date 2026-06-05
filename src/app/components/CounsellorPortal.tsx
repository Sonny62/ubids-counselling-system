import { useState } from "react";
import { ArrowLeft, Clock, User, Video, Phone, UserCircle, Sparkles, ChevronDown, ChevronUp, AlertCircle, LayoutDashboard, Calendar as CalendarIcon, Users } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface CounsellorPortalProps {
  onBack: () => void;
}

interface Appointment {
  id: string;
  time: string;
  student: string;
  studentId: string;
  type: string;
  mode: "Face-to-face" | "Phone" | "Zoom";
  description: string;
  status: "upcoming" | "in-progress" | "completed";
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

export function CounsellorPortal({ onBack }: CounsellorPortalProps) {
  const [availability, setAvailability] = useState({
    faceToFace: true,
    phone: true,
    zoom: true
  });
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");

  const todayAppointments: Appointment[] = [
    {
      id: "1",
      time: "9:00 AM",
      student: "Kwame A.",
      studentId: "UB/2024/001",
      type: "Academic Guidance",
      mode: "Face-to-face",
      description: "Struggling with course selection for next semester",
      status: "upcoming"
    },
    {
      id: "2",
      time: "10:00 AM",
      student: "Akosua M.",
      studentId: "UB/2024/045",
      type: "Career Planning",
      mode: "Zoom",
      description: "Wants to discuss internship opportunities",
      status: "upcoming"
    }
  ];

  const [waitingRoom, setWaitingRoom] = useState<WaitingStudent[]>([
    {
      id: "w1",
      name: "David O.",
      studentId: "UB/2022/111",
      reason: "Referred by Lecturer - Missing Classes",
      timeWaiting: "15 mins",
      priority: "High",
      isReferred: true
    },
    {
      id: "w2",
      name: "Sarah T.",
      studentId: "UB/2023/202",
      reason: "Course Selection Anxiety",
      timeWaiting: "5 mins",
      priority: "Medium",
      isReferred: false
    }
  ]);

  const aiSummary = {
    student: "Kwame A.",
    sessionHistory: "3 previous sessions",
    lastSession: "May 20, 2026",
    concerns: ["Course selection anxiety", "Time management", "Academic performance"],
    recommendations: ["Discuss semester planning tools", "Review academic goals", "Consider study skills workshop"]
  };

  const startSession = (id: string, isWaiting: boolean) => {
    if (isWaiting) {
      setWaitingRoom(waitingRoom.filter(s => s.id !== id));
      // In a real app, this would create an active session
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#004D40] text-primary-foreground shadow-md">
        <div className="flex items-center justify-between p-4">
          <button onClick={onBack} className="p-1">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="text-center">
            <h1 className="font-semibold">Dr. Mensah</h1>
            <p className="text-xs opacity-90">Counsellor Portal</p>
          </div>
          <div className="w-8"></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto pb-24">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsContent value="dashboard" className="p-4 max-w-lg mx-auto m-0 space-y-6">
            
            {/* Stats Overview */}
            <Card className="p-4 bg-gradient-to-br from-[#004D40]/5 to-secondary/5 border-[#004D40]/20">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold">Today's Overview</h2>
              </div>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-white rounded-lg p-3 shadow-sm border border-border">
                  <div className="text-2xl font-bold text-[#004D40]">{todayAppointments.length}</div>
                  <div className="text-xs text-muted-foreground mt-1">Appointments</div>
                </div>
                <div className="bg-white rounded-lg p-3 shadow-sm border border-border">
                  <div className="text-2xl font-bold text-[#004D40]">{waitingRoom.length}</div>
                  <div className="text-xs text-muted-foreground mt-1">Waiting Room</div>
                </div>
              </div>
            </Card>

            {/* Virtual Waiting Room */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-lg flex items-center gap-2">
                  <Users className="w-5 h-5 text-secondary" />
                  Virtual Waiting Room
                </h2>
                <Badge variant="secondary" className="bg-orange-100 text-orange-800 hover:bg-orange-100">
                  {waitingRoom.length} Waiting
                </Badge>
              </div>

              {waitingRoom.length === 0 ? (
                <Card className="p-8 text-center bg-muted/50 border-dashed">
                  <p className="text-muted-foreground">Waiting room is empty</p>
                </Card>
              ) : (
                <div className="space-y-3">
                  {waitingRoom.map((student) => (
                    <Card key={student.id} className={`p-4 shadow-sm border-l-4 ${student.priority === 'High' ? 'border-l-red-500' : 'border-l-orange-400'}`}>
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium text-[15px]">{student.name}</h3>
                            {student.isReferred && (
                              <Badge variant="outline" className="text-[10px] bg-indigo-50 text-indigo-700 border-indigo-200">Referred</Badge>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">{student.studentId}</p>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline" className={`text-xs ${student.priority === 'High' ? 'text-red-600 border-red-200 bg-red-50' : 'text-orange-600 border-orange-200 bg-orange-50'}`}>
                            {student.priority} Priority
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="bg-muted p-2 rounded-md mt-2 mb-3">
                        <p className="text-sm font-medium text-foreground/80 flex items-start gap-1.5">
                          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                          {student.reason}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3 pt-3 border-t">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                          <Clock className="w-4 h-4" />
                          Waiting: {student.timeWaiting}
                        </div>
                        <Button 
                          size="sm" 
                          className="bg-[#004D40] hover:bg-[#004D40]/90"
                          onClick={() => startSession(student.id, true)}
                        >
                          Start Session
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            {/* AI Assistant Panel */}
            <Collapsible open={aiPanelOpen} onOpenChange={setAiPanelOpen} className="mb-6">
              <Card className="shadow-sm border-[#004D40]/20">
                <CollapsibleTrigger asChild>
                  <button className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors rounded-t-lg">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-indigo-600" />
                      <h2 className="font-semibold">AI Case Assistant</h2>
                    </div>
                    {aiPanelOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="p-4 pt-0 space-y-4">
                    <div className="bg-indigo-50 p-4 rounded-lg">
                      <h3 className="font-medium mb-2 text-indigo-900">Next Session Preparation</h3>
                      <div className="space-y-2 text-sm text-indigo-800">
                        <div className="flex justify-between">
                          <span className="opacity-80">Student:</span>
                          <span className="font-medium">{aiSummary.student}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="opacity-80">History:</span>
                          <span className="font-medium">{aiSummary.sessionHistory}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-medium mb-2 text-sm">Key Concerns</h3>
                      <div className="flex flex-wrap gap-2">
                        {aiSummary.concerns.map((concern, i) => (
                          <Badge key={i} variant="outline" className="text-xs bg-white">
                            {concern}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CollapsibleContent>
              </Card>
            </Collapsible>

            {/* Availability Toggle */}
            <Card className="p-4 shadow-sm">
              <h2 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">My Availability</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <UserCircle className="w-5 h-5 text-[#004D40]" />
                    <Label htmlFor="face-to-face" className="cursor-pointer">Face-to-face</Label>
                  </div>
                  <Switch id="face-to-face" checked={availability.faceToFace} onCheckedChange={(checked) => setAvailability({...availability, faceToFace: checked})} />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#004D40]" />
                    <Label htmlFor="phone" className="cursor-pointer">Phone</Label>
                  </div>
                  <Switch id="phone" checked={availability.phone} onCheckedChange={(checked) => setAvailability({...availability, phone: checked})} />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Video className="w-5 h-5 text-[#004D40]" />
                    <Label htmlFor="zoom" className="cursor-pointer">Zoom</Label>
                  </div>
                  <Switch id="zoom" checked={availability.zoom} onCheckedChange={(checked) => setAvailability({...availability, zoom: checked})} />
                </div>
              </div>
            </Card>

            {/* Scheduled Appointments */}
            <div>
              <h2 className="font-semibold mb-3">Scheduled Today</h2>
              <div className="space-y-3">
                {todayAppointments.map((apt) => (
                  <Card key={apt.id} className="p-4 shadow-sm">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#004D40]/10 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-[#004D40]" />
                        </div>
                        <div>
                          <h3 className="font-medium">{apt.student}</h3>
                          <p className="text-xs text-muted-foreground">{apt.studentId}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {apt.time}
                      </Badge>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" className="flex-1 h-9 bg-secondary hover:bg-secondary/90">
                        Start Session
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="calendar" className="p-4 max-w-lg mx-auto m-0">
             <Card className="p-4">
               <h2 className="font-semibold mb-4 text-center">June 2026</h2>
               <div className="grid grid-cols-7 gap-2 mb-2 text-center text-xs font-medium text-muted-foreground">
                 <div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div>
               </div>
               <div className="grid grid-cols-7 gap-2">
                 <div className="aspect-square"></div>
                 <div className="aspect-square"></div>
                 {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => (
                   <div key={day} className={`aspect-square flex items-center justify-center text-sm rounded-md ${day === 3 ? 'bg-[#004D40] text-white' : 'hover:bg-muted cursor-pointer'}`}>
                     {day}
                   </div>
                 ))}
               </div>
             </Card>
          </TabsContent>

          <TabsContent value="referrals" className="p-4 max-w-lg mx-auto m-0 space-y-4">
            <h2 className="font-semibold text-lg">Incoming Referrals</h2>
            <Card className="p-4 border-l-4 border-l-indigo-500">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-medium">David O.</h3>
                <Badge className="bg-indigo-100 text-indigo-800 hover:bg-indigo-100">Reviewing</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">Referred by: Dr. Acheampong (Dean of Science)</p>
              <p className="text-sm bg-muted p-2 rounded">Missing classes, seems distressed. Needs immediate attention.</p>
              <div className="flex gap-2 mt-3">
                <Button size="sm" variant="outline" className="flex-1">View Details</Button>
                <Button size="sm" className="flex-1 bg-[#004D40]">Accept & Assign</Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Bottom Nav for Counsellor */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-border z-40 pb-safe">
        <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
          <button 
            onClick={() => setActiveTab("dashboard")} 
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${activeTab === "dashboard" ? "text-[#004D40]" : "text-muted-foreground"}`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-[10px] font-medium">Dashboard</span>
          </button>
          
          <button 
            onClick={() => setActiveTab("calendar")} 
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${activeTab === "calendar" ? "text-[#004D40]" : "text-muted-foreground"}`}
          >
            <CalendarIcon className="w-5 h-5" />
            <span className="text-[10px] font-medium">Calendar</span>
          </button>

          <button 
            onClick={() => setActiveTab("referrals")} 
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${activeTab === "referrals" ? "text-[#004D40]" : "text-muted-foreground"}`}
          >
            <Users className="w-5 h-5" />
            <span className="text-[10px] font-medium">Referrals</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
