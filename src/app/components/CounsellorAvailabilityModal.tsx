import { useState } from "react";
import { Calendar, MapPin, Phone, Video } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";

interface CounsellorAvailabilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: Date;
}

export function CounsellorAvailabilityModal({
  isOpen,
  onClose,
  selectedDate
}: CounsellorAvailabilityModalProps) {
  const [availability, setAvailability] = useState({
    faceToFace: true,
    phone: true,
    zoom: false
  });

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  };

  const handleSave = () => {
    // Save availability for this date
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Calendar className="w-5 h-5 text-primary" />
            Set Availability
          </DialogTitle>
          <DialogDescription className="text-base">
            {formatDate(selectedDate)}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <p className="text-sm font-medium text-muted-foreground">
            Toggle session modes available for this date:
          </p>

          <Card className="p-4 space-y-4">
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <Label htmlFor="face-to-face" className="cursor-pointer font-medium">
                    Face-to-face
                  </Label>
                  <p className="text-xs text-muted-foreground">In-person sessions</p>
                </div>
              </div>
              <Switch
                id="face-to-face"
                checked={availability.faceToFace}
                onCheckedChange={(checked) => setAvailability({ ...availability, faceToFace: checked })}
              />
            </div>

            <div className="border-t pt-4 flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-green-700" />
                </div>
                <div>
                  <Label htmlFor="phone" className="cursor-pointer font-medium">
                    Phone
                  </Label>
                  <p className="text-xs text-muted-foreground">Call sessions</p>
                </div>
              </div>
              <Switch
                id="phone"
                checked={availability.phone}
                onCheckedChange={(checked) => setAvailability({ ...availability, phone: checked })}
              />
            </div>

            <div className="border-t pt-4 flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                  <Video className="w-5 h-5 text-purple-700" />
                </div>
                <div>
                  <Label htmlFor="zoom" className="cursor-pointer font-medium">
                    Zoom
                  </Label>
                  <p className="text-xs text-muted-foreground">Online video sessions</p>
                </div>
              </div>
              <Switch
                id="zoom"
                checked={availability.zoom}
                onCheckedChange={(checked) => setAvailability({ ...availability, zoom: checked })}
              />
            </div>
          </Card>
        </div>

        <div className="flex gap-3 mt-6">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button onClick={handleSave} className="flex-1">
            Save Availability
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
