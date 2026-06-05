import { Calendar, Shield, Wifi, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

export function WelcomeScreen({ onGetStarted }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      {/* Header */}
      <header className="p-6 text-center">
        <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-white text-3xl font-bold">U</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">UBIDS</h1>
        <p className="text-muted-foreground">Student Counselling Portal</p>
      </header>

      {/* Main Content */}
      <main className="p-6 max-w-lg mx-auto">
        <div className="mb-8 text-center">
          <h2 className="text-xl font-semibold mb-3">
            Welcome to Your Wellness Journey
          </h2>
          <p className="text-muted-foreground">
            Book confidential counselling sessions with ease, designed for low-bandwidth environments
          </p>
        </div>

        {/* Features */}
        <div className="space-y-4 mb-8">
          <Card className="p-5 shadow-sm border-l-4 border-l-primary">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Easy Booking</h3>
                <p className="text-sm text-muted-foreground">
                  Schedule appointments in just 2 clicks. View your calendar and manage sessions on the go.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-5 shadow-sm border-l-4 border-l-secondary">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Complete Privacy</h3>
                <p className="text-sm text-muted-foreground">
                  All sessions are confidential. Notifications use neutral language to protect your privacy.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-5 shadow-sm border-l-4 border-l-chart-3">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-chart-3/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Wifi className="w-6 h-6 text-chart-3" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Offline Support</h3>
                <p className="text-sm text-muted-foreground">
                  Works seamlessly in low-bandwidth areas. Your bookings are saved and synced when online.
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Service Types */}
        <Card className="p-5 mb-8 bg-muted border-0">
          <h3 className="font-semibold mb-3">Available Services</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-background p-3 rounded-lg">
              <p className="font-medium">Academic Guidance</p>
            </div>
            <div className="bg-background p-3 rounded-lg">
              <p className="font-medium">Career Planning</p>
            </div>
            <div className="bg-background p-3 rounded-lg">
              <p className="font-medium">Personal Support</p>
            </div>
            <div className="bg-background p-3 rounded-lg">
              <p className="font-medium">Financial Counselling</p>
            </div>
          </div>
        </Card>

        {/* Session Modes */}
        <div className="mb-8">
          <h3 className="font-semibold mb-3 text-center">Choose Your Preferred Mode</h3>
          <div className="flex justify-center gap-4 text-center">
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl">👥</span>
              </div>
              <p className="text-xs text-muted-foreground">Face-to-face</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl">📞</span>
              </div>
              <p className="text-xs text-muted-foreground">Phone</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl">💻</span>
              </div>
              <p className="text-xs text-muted-foreground">Zoom</p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <Button
          onClick={onGetStarted}
          className="w-full h-14 bg-primary hover:bg-primary/90 text-white shadow-lg mb-4"
        >
          Get Started
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>

        <p className="text-xs text-center text-muted-foreground">
          University of Business and Integrated Development Studies
          <br />
          Student Wellness Center
        </p>
      </main>
    </div>
  );
}
