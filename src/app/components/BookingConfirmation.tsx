import { CheckCircle2, Calendar, Clock, User, ArrowRight, Download } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface BookingConfirmationProps {
  onBackToDashboard: () => void;
  onViewNotifications: () => void;
}

export function BookingConfirmation({ onBackToDashboard, onViewNotifications }: BookingConfirmationProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-secondary text-white shadow-md">
        <div className="p-4 text-center">
          <h1 className="font-semibold">Booking Confirmed</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 pb-24 max-w-lg mx-auto">
        {/* Success Message */}
        <div className="text-center mb-8 pt-6">
          <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-2xl font-semibold mb-2">Appointment Booked!</h2>
          <p className="text-muted-foreground">Your session has been successfully scheduled</p>
        </div>

        {/* Appointment Details Card */}
        <Card className="p-6 shadow-sm mb-6 border-2 border-secondary/20">
          <div className="flex items-center gap-2 mb-4">
            <Badge className="bg-secondary">Confirmed</Badge>
            <span className="text-xs text-muted-foreground">Booking ID: UB-2026-0532</span>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-primary mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Date</p>
                <p className="font-medium">Thursday, June 5, 2026</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-primary mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Time</p>
                <p className="font-medium">10:00 AM - 11:00 AM</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <User className="w-5 h-5 text-primary mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Counsellor</p>
                <p className="font-medium">Dr. Mensah</p>
              </div>
            </div>

            <div className="pt-4 border-t">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted-foreground">Service Type</span>
                <span className="font-medium">Academic Guidance</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Mode</span>
                <Badge variant="outline">Face-to-face</Badge>
              </div>
            </div>
          </div>
        </Card>

        {/* Location Information */}
        <Card className="p-4 mb-6 bg-muted border-0">
          <h3 className="font-semibold mb-2">Location</h3>
          <p className="text-sm text-muted-foreground mb-2">
            Student Wellness Center<br />
            Room 204, Main Campus<br />
            UBIDS, Wa Campus
          </p>
          <p className="text-xs text-muted-foreground">
            Please arrive 5 minutes early with your student ID
          </p>
        </Card>

        {/* What Happens Next */}
        <Card className="p-4 mb-6 shadow-sm">
          <h3 className="font-semibold mb-3">What Happens Next?</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-bold text-primary">1</span>
              </div>
              <p className="text-sm text-muted-foreground">
                You'll receive a confirmation email and SMS reminder
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-bold text-primary">2</span>
              </div>
              <p className="text-sm text-muted-foreground">
                A reminder will be sent 24 hours before your session
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-bold text-primary">3</span>
              </div>
              <p className="text-sm text-muted-foreground">
                You can reschedule or cancel up to 24 hours in advance
              </p>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            onClick={onViewNotifications}
            variant="outline"
            className="w-full h-12 border-primary text-primary hover:bg-primary/5"
          >
            <Download className="w-4 h-4 mr-2" />
            View Notification Examples
          </Button>

          <Button
            onClick={onBackToDashboard}
            className="w-full h-12 bg-primary hover:bg-primary/90"
          >
            Back to Dashboard
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Confidentiality Notice */}
        <Card className="p-4 mt-6 bg-accent border-accent-foreground/20">
          <p className="text-xs text-accent-foreground/80 text-center">
            All counselling sessions are completely confidential. Your privacy is protected by UBIDS Student Welfare Policy.
          </p>
        </Card>
      </main>
    </div>
  );
}
