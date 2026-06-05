import { useState } from "react";
import { ArrowLeft, ArrowRight, Calendar, Clock, Wifi, WifiOff, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface BookingFormProps {
  onBack: () => void;
  onComplete: () => void;
}

export function BookingForm({ onBack, onComplete }: BookingFormProps) {
  const [step, setStep] = useState(1);
  const [isOnline, setIsOnline] = useState(true);
  const [formData, setFormData] = useState({
    serviceType: "",
    mode: "",
    date: "",
    time: "",
    description: ""
  });

  const totalSteps = 4;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1: return formData.serviceType !== "";
      case 2: return formData.mode !== "";
      case 3: return formData.date !== "" && formData.time !== "";
      case 4: return formData.description.length > 10;
      default: return false;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-md">
        <div className="flex items-center justify-between p-4">
          <button onClick={handleBack} className="p-1">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="font-semibold">Book Appointment</h1>
          <div className="flex items-center gap-1.5">
            {isOnline ? (
              <Wifi className="w-4 h-4" />
            ) : (
              <WifiOff className="w-4 h-4 text-destructive" />
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="px-4 pb-3">
          <div className="flex items-center justify-between mb-2">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div key={i} className="flex items-center flex-1">
                <div
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                    ${i + 1 <= step ? "bg-white text-primary" : "bg-primary-foreground/30 text-white"}
                  `}
                >
                  {i + 1}
                </div>
                {i < totalSteps - 1 && (
                  <div className={`flex-1 h-1 mx-2 ${i + 1 < step ? "bg-white" : "bg-primary-foreground/30"}`} />
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-center opacity-90">
            Step {step} of {totalSteps}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 pb-24 max-w-lg mx-auto">
        <Card className="p-6 shadow-sm">
          {/* Step 1: Service Type */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h2 className="font-semibold mb-1">Select Service Type</h2>
                <p className="text-sm text-muted-foreground">What kind of support do you need?</p>
              </div>

              <div className="space-y-3">
                <Select value={formData.serviceType} onValueChange={(value) => setFormData({...formData, serviceType: value})}>
                  <SelectTrigger className="w-full h-12">
                    <SelectValue placeholder="Choose a service type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="academic">Academic Guidance</SelectItem>
                    <SelectItem value="career">Career Planning</SelectItem>
                    <SelectItem value="personal">Personal Support</SelectItem>
                    <SelectItem value="financial">Financial Counselling</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.serviceType && (
                <div className="bg-muted p-3 rounded-lg text-sm">
                  <p className="text-muted-foreground">
                    {formData.serviceType === "academic" && "Academic guidance helps with study strategies, course selection, and academic challenges."}
                    {formData.serviceType === "career" && "Career planning provides guidance on career paths, internships, and professional development."}
                    {formData.serviceType === "personal" && "Personal support offers a safe space to discuss well-being and life challenges."}
                    {formData.serviceType === "financial" && "Financial counselling assists with budgeting, loans, and financial planning."}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Preferred Mode */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h2 className="font-semibold mb-1">Preferred Mode</h2>
                <p className="text-sm text-muted-foreground">How would you like to connect?</p>
              </div>

              <RadioGroup value={formData.mode} onValueChange={(value) => setFormData({...formData, mode: value})}>
                <div className="space-y-3">
                  <label className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${formData.mode === "face-to-face" ? "border-primary bg-muted" : "border-border"}`}>
                    <RadioGroupItem value="face-to-face" id="face-to-face" />
                    <div className="flex-1">
                      <p className="font-medium">Face-to-face</p>
                      <p className="text-sm text-muted-foreground">In-person session at counselling office</p>
                    </div>
                  </label>

                  <label className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${formData.mode === "phone" ? "border-primary bg-muted" : "border-border"}`}>
                    <RadioGroupItem value="phone" id="phone" />
                    <div className="flex-1">
                      <p className="font-medium">Phone Call</p>
                      <p className="text-sm text-muted-foreground">Voice call to your registered number</p>
                    </div>
                  </label>

                  <label className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${formData.mode === "zoom" ? "border-primary bg-muted" : "border-border"}`}>
                    <RadioGroupItem value="zoom" id="zoom" />
                    <div className="flex-1">
                      <p className="font-medium">Zoom Meeting</p>
                      <p className="text-sm text-muted-foreground">Video session with link sent to your email</p>
                    </div>
                  </label>
                </div>
              </RadioGroup>
            </div>
          )}

          {/* Step 3: Date & Time */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h2 className="font-semibold mb-1">Select Date & Time</h2>
                <p className="text-sm text-muted-foreground">Choose your preferred slot</p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="date" className="mb-2 block">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    min={new Date().toISOString().split('T')[0]}
                    className="h-12"
                  />
                </div>

                <div>
                  <Label htmlFor="time" className="mb-2 block">Time</Label>
                  <Select value={formData.time} onValueChange={(value) => setFormData({...formData, time: value})}>
                    <SelectTrigger className="w-full h-12">
                      <SelectValue placeholder="Choose a time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="09:00">9:00 AM</SelectItem>
                      <SelectItem value="10:00">10:00 AM</SelectItem>
                      <SelectItem value="11:00">11:00 AM</SelectItem>
                      <SelectItem value="14:00">2:00 PM</SelectItem>
                      <SelectItem value="15:00">3:00 PM</SelectItem>
                      <SelectItem value="16:00">4:00 PM</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {formData.date && formData.time && (
                  <div className="bg-accent p-3 rounded-lg">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-accent-foreground mt-0.5" />
                      <div>
                        <p className="font-medium text-sm text-accent-foreground">Availability Confirmed</p>
                        <p className="text-xs text-accent-foreground/80">This slot is available for {formData.mode} sessions</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 4: Problem Description */}
          {step === 4 && (
            <div className="space-y-4">
              <div>
                <h2 className="font-semibold mb-1">Brief Description</h2>
                <p className="text-sm text-muted-foreground">Help us prepare for your session (optional but recommended)</p>
              </div>

              <div>
                <Textarea
                  placeholder="Share what's on your mind... This information is private and helps the counsellor prepare."
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="min-h-32 resize-none"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  {formData.description.length} characters • Minimum 10 recommended
                </p>
              </div>

              <div className="bg-muted p-3 rounded-lg text-sm space-y-2">
                <h3 className="font-medium">Session Summary</h3>
                <div className="space-y-1 text-muted-foreground">
                  <p>• Type: {formData.serviceType === "academic" ? "Academic Guidance" : formData.serviceType === "career" ? "Career Planning" : "Personal Support"}</p>
                  <p>• Mode: {formData.mode === "face-to-face" ? "Face-to-face" : formData.mode === "phone" ? "Phone Call" : "Zoom Meeting"}</p>
                  <p>• Date: {formData.date || "Not selected"}</p>
                  <p>• Time: {formData.time || "Not selected"}</p>
                </div>
              </div>

              {!isOnline && (
                <div className="bg-destructive/10 border border-destructive/20 p-3 rounded-lg text-sm flex items-start gap-2">
                  <WifiOff className="w-4 h-4 text-destructive mt-0.5" />
                  <p className="text-destructive">Your booking will be saved locally and submitted when you're back online.</p>
                </div>
              )}
            </div>
          )}
        </Card>

        {/* Navigation Buttons */}
        <div className="flex gap-3 mt-6">
          <Button
            variant="outline"
            onClick={handleBack}
            className="flex-1 h-12"
          >
            {step === 1 ? "Cancel" : "Back"}
          </Button>
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="flex-1 h-12 bg-secondary hover:bg-secondary/90"
          >
            {step === totalSteps ? "Confirm Booking" : "Continue"}
            {step < totalSteps && <ArrowRight className="w-4 h-4 ml-2" />}
          </Button>
        </div>
      </main>
    </div>
  );
}
