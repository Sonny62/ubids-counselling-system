import { useState } from "react";
import { ArrowLeft, User, AlertCircle, FileText, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";

interface ReferralPortalProps {
  onBack: () => void;
}

export function ReferralPortal({ onBack }: ReferralPortalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    studentId: "",
    studentName: "",
    reason: "",
    urgency: "medium",
    notes: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-semibold mb-2">Referral Submitted</h2>
        <p className="text-center text-muted-foreground mb-6 max-w-sm">
          The student has been referred to the counselling team. They will appear in the Virtual Waiting Room for immediate attention.
        </p>
        <Button onClick={() => setSubmitted(false)} className="w-full max-w-xs">
          Submit Another Referral
        </Button>
        <Button variant="ghost" onClick={onBack} className="w-full max-w-xs mt-2">
          Back to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#312E81] text-primary-foreground shadow-md">
        <div className="flex items-center justify-between p-4">
          <button onClick={onBack} className="p-1">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="text-center">
            <h1 className="font-semibold">Staff Referral Form</h1>
            <p className="text-xs opacity-90">Confidential</p>
          </div>
          <div className="w-8"></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 pb-24 max-w-lg mx-auto">
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-1">Refer a Student</h2>
          <p className="text-sm text-muted-foreground">
            Use this form to securely refer a student to the counselling team. 
            High urgency referrals will be prioritized in the Virtual Waiting Room.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card className="p-4 space-y-4">
            <div className="flex items-center gap-2 mb-2 text-[#312E81]">
              <User className="w-5 h-5" />
              <h3 className="font-medium">Student Details</h3>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="studentId">Student ID *</Label>
              <Input 
                id="studentId" 
                placeholder="e.g. UB/2023/123" 
                required
                value={formData.studentId}
                onChange={(e) => setFormData({...formData, studentId: e.target.value})}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="studentName">Student Name *</Label>
              <Input 
                id="studentName" 
                placeholder="Full name" 
                required
                value={formData.studentName}
                onChange={(e) => setFormData({...formData, studentName: e.target.value})}
              />
            </div>
          </Card>

          <Card className="p-4 space-y-4">
            <div className="flex items-center gap-2 mb-2 text-[#312E81]">
              <AlertCircle className="w-5 h-5" />
              <h3 className="font-medium">Referral Info</h3>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="reason">Primary Reason for Referral *</Label>
              <Input 
                id="reason" 
                placeholder="e.g. Missing classes, Expressed anxiety" 
                required
                value={formData.reason}
                onChange={(e) => setFormData({...formData, reason: e.target.value})}
              />
            </div>

            <div className="space-y-3 pt-2">
              <Label>Urgency Level *</Label>
              <RadioGroup 
                value={formData.urgency} 
                onValueChange={(val) => setFormData({...formData, urgency: val})}
                className="flex flex-col gap-2"
              >
                <div className="flex items-center space-x-2 border p-3 rounded-md hover:bg-muted/50 cursor-pointer">
                  <RadioGroupItem value="high" id="urgency-high" className="text-red-600" />
                  <Label htmlFor="urgency-high" className="flex-1 cursor-pointer">
                    <span className="text-red-600 font-medium">High</span> - Needs immediate attention
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border p-3 rounded-md hover:bg-muted/50 cursor-pointer">
                  <RadioGroupItem value="medium" id="urgency-medium" className="text-orange-600" />
                  <Label htmlFor="urgency-medium" className="flex-1 cursor-pointer">
                    <span className="text-orange-600 font-medium">Medium</span> - Schedule soon
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border p-3 rounded-md hover:bg-muted/50 cursor-pointer">
                  <RadioGroupItem value="low" id="urgency-low" className="text-blue-600" />
                  <Label htmlFor="urgency-low" className="flex-1 cursor-pointer">
                    <span className="text-blue-600 font-medium">Low</span> - Standard follow-up
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </Card>

          <Card className="p-4 space-y-4">
            <div className="flex items-center gap-2 mb-2 text-[#312E81]">
              <FileText className="w-5 h-5" />
              <h3 className="font-medium">Additional Notes</h3>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="notes">Context or Observations</Label>
              <Textarea 
                id="notes" 
                placeholder="Please provide any relevant context..." 
                className="min-h-[100px]"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
              />
            </div>
          </Card>

          <Button type="submit" className="w-full h-12 bg-[#312E81] hover:bg-[#312E81]/90 text-white text-lg">
            Submit Referral
          </Button>
        </form>
      </main>
    </div>
  );
}
