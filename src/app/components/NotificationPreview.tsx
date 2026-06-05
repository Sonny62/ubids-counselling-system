import { ArrowLeft, Mail, MessageSquare, Calendar, Clock, Shield } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface NotificationPreviewProps {
  onBack: () => void;
}

export function NotificationPreview({ onBack }: NotificationPreviewProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-md">
        <div className="flex items-center justify-between p-4">
          <button onClick={onBack} className="p-1">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="font-semibold">Notification Examples</h1>
          <div className="w-8"></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 pb-24 max-w-lg mx-auto">
        {/* Privacy Notice */}
        <Card className="p-4 mb-6 bg-accent border-accent-foreground/20">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-accent-foreground mt-0.5" />
            <div>
              <h2 className="font-semibold text-accent-foreground mb-1">Privacy-First Design</h2>
              <p className="text-sm text-accent-foreground/80">
                All notifications use neutral language to protect student privacy. No specific details about counselling topics are included in messages.
              </p>
            </div>
          </div>
        </Card>

        {/* SMS Notification */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <MessageSquare className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">SMS Notification</h2>
          </div>

          <Card className="p-4 shadow-sm bg-gradient-to-br from-gray-50 to-gray-100 border-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">U</span>
              </div>
              <div>
                <p className="text-xs font-semibold">UBIDS Counselling</p>
                <p className="text-xs text-muted-foreground">+233 24 XXX XXXX</p>
              </div>
            </div>

            <div className="bg-white p-3 rounded-lg text-sm leading-relaxed">
              <p className="mb-2">
                <strong>Session Reminder</strong>
              </p>
              <p className="text-muted-foreground">
                You have a scheduled session tomorrow, June 5 at 10:00 AM.
              </p>
              <p className="text-muted-foreground mt-2">
                Location: Student Wellness Center, Room 204
              </p>
              <p className="text-muted-foreground mt-2 text-xs">
                Need to reschedule? Visit portal.ubids.edu.gh or call 0302-XXXX
              </p>
            </div>

            <p className="text-xs text-muted-foreground mt-2 text-right">
              Delivered 2:45 PM
            </p>
          </Card>
        </div>

        {/* Email Notification */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Mail className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">Email Notification</h2>
          </div>

          <Card className="p-0 shadow-sm overflow-hidden">
            {/* Email Header */}
            <div className="bg-primary p-4 text-primary-foreground">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold">U</span>
                </div>
                <div>
                  <h3 className="font-semibold">UBIDS Student Wellness</h3>
                  <p className="text-xs opacity-90">counselling@ubids.edu.gh</p>
                </div>
              </div>
            </div>

            {/* Email Body */}
            <div className="p-4 bg-white">
              <div className="mb-4">
                <p className="text-xs text-muted-foreground mb-1">Subject:</p>
                <h3 className="font-semibold">Session Confirmation - June 5, 2026</h3>
              </div>

              <div className="space-y-3 text-sm">
                <p>Dear Student,</p>

                <p>This is to confirm your scheduled session at the Student Wellness Center.</p>

                <div className="bg-muted p-3 rounded-lg space-y-2">
                  <div className="flex items-start gap-2">
                    <Calendar className="w-4 h-4 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Date</p>
                      <p className="text-muted-foreground">Thursday, June 5, 2026</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Time</p>
                      <p className="text-muted-foreground">10:00 AM - 11:00 AM</p>
                    </div>
                  </div>
                </div>

                <div className="bg-accent p-3 rounded-lg">
                  <p className="font-medium text-accent-foreground mb-1">Important Reminders:</p>
                  <ul className="text-xs text-accent-foreground/80 space-y-1 list-disc list-inside">
                    <li>Please arrive 5 minutes early</li>
                    <li>Bring your student ID card</li>
                    <li>All sessions are confidential</li>
                  </ul>
                </div>

                <p>If you need to reschedule, please log into your student portal at least 24 hours in advance.</p>

                <p className="text-muted-foreground">
                  Best regards,<br />
                  <strong>UBIDS Student Wellness Team</strong>
                </p>
              </div>

              <div className="mt-4 pt-4 border-t text-xs text-muted-foreground">
                <p>University of Business and Integrated Development Studies</p>
                <p>Student Wellness Center | Room 204, Main Campus</p>
                <p>+233 302 XXXX | counselling@ubids.edu.gh</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Design Notes */}
        <Card className="p-4 bg-muted border-0">
          <h3 className="font-semibold mb-3 text-sm">Privacy Design Principles</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-secondary mt-0.5">✓</span>
              <span>Generic subject lines: "Session Reminder" not "Counselling Appointment"</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-secondary mt-0.5">✓</span>
              <span>No service type mentioned (academic, career, personal)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-secondary mt-0.5">✓</span>
              <span>Neutral sender name: "Student Wellness" not "Counselling Office"</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-secondary mt-0.5">✓</span>
              <span>No problem descriptions or case details in notifications</span>
            </li>
          </ul>
        </Card>

        <Button
          variant="outline"
          onClick={onBack}
          className="w-full mt-6 h-12"
        >
          Back to Dashboard
        </Button>
      </main>
    </div>
  );
}
