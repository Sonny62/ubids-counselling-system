import { useState } from "react";
import { useNavigate } from "react-router";
import { Calendar, Clock, User, MapPin, Video, Phone, X, CalendarX } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { BottomNav } from "./BottomNav";
import { ModernHeader } from "./ModernHeader";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { toast } from "sonner";

interface Appointment {
  id: string;
  serviceType: string;
  counsellor: string;
  date: string;
  time: string;
  mode: "Face-to-face" | "Phone" | "Zoom";
  status: "Confirmed" | "Completed" | "Cancelled";
}

export function Bookings() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"home" | "bookings" | "notifications" | "profile">("bookings");
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<string | null>(null);

  const [upcomingAppointments, setUpcomingAppointments] = useState<Appointment[]>([
    {
      id: "1",
      serviceType: "Academic Guidance",
      counsellor: "Dr. Mensah",
      date: "June 5, 2026",
      time: "10:00 AM",
      mode: "Face-to-face",
      status: "Confirmed"
    },
    {
      id: "2",
      serviceType: "Career Planning",
      counsellor: "Mrs. Amoah",
      date: "June 10, 2026",
      time: "2:00 PM",
      mode: "Zoom",
      status: "Confirmed"
    },
    {
      id: "3",
      serviceType: "Personal Counselling",
      counsellor: "Dr. Owusu",
      date: "June 15, 2026",
      time: "11:30 AM",
      mode: "Phone",
      status: "Confirmed"
    }
  ]);

  const [pastAppointments] = useState<Appointment[]>([
    {
      id: "4",
      serviceType: "Academic Guidance",
      counsellor: "Dr. Mensah",
      date: "May 28, 2026",
      time: "3:00 PM",
      mode: "Face-to-face",
      status: "Completed"
    },
    {
      id: "5",
      serviceType: "Career Planning",
      counsellor: "Mrs. Amoah",
      date: "May 15, 2026",
      time: "1:00 PM",
      mode: "Zoom",
      status: "Completed"
    },
    {
      id: "6",
      serviceType: "Personal Counselling",
      counsellor: "Dr. Owusu",
      date: "April 22, 2026",
      time: "10:00 AM",
      mode: "Face-to-face",
      status: "Cancelled"
    }
  ]);

  const handleCancelClick = (appointmentId: string) => {
    setSelectedAppointment(appointmentId);
    setCancelDialogOpen(true);
  };

  const handleConfirmCancel = () => {
    if (selectedAppointment) {
      setUpcomingAppointments(prev =>
        prev.map(apt =>
          apt.id === selectedAppointment
            ? { ...apt, status: "Cancelled" as const }
            : apt
        )
      );
      toast.success("Appointment cancelled successfully");
    }
    setCancelDialogOpen(false);
    setSelectedAppointment(null);
  };

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case "Face-to-face":
        return <MapPin className="w-4 h-4" />;
      case "Zoom":
        return <Video className="w-4 h-4" />;
      case "Phone":
        return <Phone className="w-4 h-4" />;
      default:
        return <MapPin className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-800 border-green-200";
      case "Completed":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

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

  const AppointmentCard = ({ appointment, showCancel }: { appointment: Appointment; showCancel: boolean }) => (
    <Card className="p-4 shadow-sm border-l-4 border-l-primary">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-medium mb-1">{appointment.serviceType}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <User className="w-4 h-4" />
            <span>{appointment.counsellor}</span>
          </div>
        </div>
        <Badge variant="outline" className={getStatusColor(appointment.status)}>
          {appointment.status}
        </Badge>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <span>{appointment.date}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <span>{appointment.time}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          {getModeIcon(appointment.mode)}
          <span>{appointment.mode}</span>
        </div>
      </div>

      {showCancel && appointment.status === "Confirmed" && (
        <Button
          variant="outline"
          className="w-full text-destructive border-destructive hover:bg-destructive hover:text-white"
          onClick={() => handleCancelClick(appointment.id)}
        >
          <X className="w-4 h-4 mr-2" />
          Cancel Appointment
        </Button>
      )}
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <ModernHeader title="My Bookings" subtitle="Manage your appointments" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="past">Past</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-4">
            {upcomingAppointments.length > 0 ? (
              upcomingAppointments.map((appointment) => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  showCancel={true}
                />
              ))
            ) : (
              <div className="text-center py-12">
                <CalendarX className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-medium mb-2">No Upcoming Appointments</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  You don't have any scheduled appointments
                </p>
                <Button onClick={() => navigate("/booking")}>
                  Book New Appointment
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="past" className="space-y-4">
            {pastAppointments.length > 0 ? (
              pastAppointments.map((appointment) => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  showCancel={false}
                />
              ))
            ) : (
              <div className="text-center py-12">
                <Calendar className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-medium mb-2">No Past Appointments</h3>
                <p className="text-sm text-muted-foreground">
                  Your completed appointments will appear here
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      <AlertDialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel Appointment?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to cancel this appointment? This action cannot be undone.
              Please consider rescheduling instead if you need a different time.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep Appointment</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmCancel}
              className="bg-destructive hover:bg-destructive/90"
            >
              Yes, Cancel
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
}
