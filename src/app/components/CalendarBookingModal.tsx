import { useState } from "react";
import { Calendar, MapPin, Phone, Video, Clock, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface CalendarBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: Date;
  onBookSession: (mode: string) => void;
}

interface SessionOption {
  id: string;
  mode: "Face-to-face" | "Phone" | "Zoom";
  icon: typeof MapPin;
  slots: string[];
  description: string;
  color: string;
  bgColor: string;
}

export function CalendarBookingModal({
  isOpen,
  onClose,
  selectedDate,
  onBookSession
}: CalendarBookingModalProps) {
  const [selectedMode, setSelectedMode] = useState<string | null>(null);

  const sessionOptions: SessionOption[] = [
    {
      id: "face-to-face",
      mode: "Face-to-face",
      icon: MapPin,
      slots: ["9:00 AM", "10:00 AM", "2:00 PM", "3:00 PM"],
      description: "In-person session at the counselling office",
      color: "text-blue-700",
      bgColor: "bg-blue-50 border-blue-200 hover:bg-blue-100"
    },
    {
      id: "phone",
      mode: "Phone",
      icon: Phone,
      slots: ["9:30 AM", "11:00 AM", "1:00 PM", "4:00 PM"],
      description: "Phone call session (low bandwidth)",
      color: "text-green-700",
      bgColor: "bg-green-50 border-green-200 hover:bg-green-100"
    },
    {
      id: "zoom",
      mode: "Zoom",
      icon: Video,
      slots: ["10:30 AM", "12:00 PM", "2:30 PM"],
      description: "Online video session via Zoom",
      color: "text-purple-700",
      bgColor: "bg-purple-50 border-purple-200 hover:bg-purple-100"
    }
  ];

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  };

  const handleBookNow = () => {
    if (selectedMode) {
      onBookSession(selectedMode);
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Calendar className="w-5 h-5 text-primary" />
            Book a Session
          </DialogTitle>
          <DialogDescription className="text-base">
            {formatDate(selectedDate)}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 mt-4">
          <p className="text-sm font-medium text-muted-foreground">
            Choose your preferred session type:
          </p>

          {sessionOptions.map((option) => {
            const Icon = option.icon;
            const isSelected = selectedMode === option.mode;

            return (
              <Card
                key={option.id}
                className={`p-4 cursor-pointer transition-all border-2 ${
                  isSelected
                    ? "border-primary shadow-md"
                    : option.bgColor
                }`}
                onClick={() => setSelectedMode(option.mode)}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${option.bgColor}`}>
                    <Icon className={`w-5 h-5 ${option.color}`} />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold">{option.mode}</h3>
                      {option.slots.length > 0 && (
                        <Badge variant="outline" className="text-xs">
                          {option.slots.length} slots
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">
                      {option.description}
                    </p>

                    {/* Available Time Slots */}
                    {isSelected && option.slots.length > 0 && (
                      <div className="mt-3 pt-3 border-t">
                        <div className="flex items-center gap-2 mb-2 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>Available times:</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {option.slots.map((slot) => (
                            <Badge
                              key={slot}
                              variant="secondary"
                              className="text-xs px-2 py-1"
                            >
                              {slot}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {isSelected && (
                    <div className="flex-shrink-0">
                      <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-white" />
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        <div className="flex gap-3 mt-6">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={handleBookNow}
            disabled={!selectedMode}
            className="flex-1"
          >
            Continue to Booking
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <p className="text-xs text-center text-muted-foreground mt-4">
          All sessions are confidential and private
        </p>
      </DialogContent>
    </Dialog>
  );
}
