import { useState } from "react";
import { useNavigate } from "react-router";
import { User, Mail, Phone, IdCard, Edit2, Save, X, LogOut, Lock, Eye, EyeOff } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Avatar } from "./ui/avatar";
import { BottomNav } from "./BottomNav";
import { ModernHeader } from "./ModernHeader";
import { useAuth } from "../contexts/AuthContext";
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

export function Profile() {
  const navigate = useNavigate();
  const { user, logout, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<"home" | "bookings" | "notifications" | "profile">("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);

  const [editedProfile, setEditedProfile] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || ""
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });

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

  const handleEditToggle = () => {
    if (isEditing) {
      setEditedProfile({
        fullName: user?.fullName || "",
        email: user?.email || "",
        phoneNumber: user?.phoneNumber || ""
      });
    }
    setIsEditing(!isEditing);
  };

  const handleSaveProfile = () => {
    if (!editedProfile.fullName.trim()) {
      toast.error("Full name is required");
      return;
    }

    if (!editedProfile.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (!editedProfile.phoneNumber.match(/^[0-9]{10,15}$/)) {
      toast.error("Please enter a valid phone number");
      return;
    }

    updateProfile(editedProfile);
    setIsEditing(false);
    toast.success("Profile updated successfully");
  };

  const handlePasswordChange = () => {
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      toast.error("Please fill in all password fields");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error("New password must be at least 6 characters");
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    toast.success("Password changed successfully");
    setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    setIsChangingPassword(false);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <ModernHeader title="My Profile" subtitle="Manage your account" />

      <main className="p-4 pb-24 max-w-lg mx-auto">
        <div className="text-center mb-6">
          <Avatar className="w-24 h-24 mx-auto mb-3 bg-gradient-to-br from-primary to-secondary">
            <User className="w-12 h-12 text-white" />
          </Avatar>
          <h2 className="text-xl font-semibold">{user.fullName}</h2>
          <p className="text-sm text-muted-foreground">{user.studentId}</p>
        </div>

        <Card className="p-5 mb-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Personal Information</h3>
            {!isEditing ? (
              <Button variant="ghost" size="sm" onClick={handleEditToggle}>
                <Edit2 className="w-4 h-4 mr-2" />
                Edit
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={handleEditToggle}>
                  <X className="w-4 h-4" />
                </Button>
                <Button variant="default" size="sm" onClick={handleSaveProfile}>
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </Button>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <IdCard className="w-5 h-5 text-muted-foreground mt-2" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-1">Student ID</p>
                <p className="font-medium">{user.studentId}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <User className="w-5 h-5 text-muted-foreground mt-2" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-1">Full Name</p>
                {isEditing ? (
                  <Input
                    value={editedProfile.fullName}
                    onChange={(e) => setEditedProfile({ ...editedProfile, fullName: e.target.value })}
                    className="h-9"
                  />
                ) : (
                  <p className="font-medium">{user.fullName}</p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-muted-foreground mt-2" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-1">Email Address</p>
                {isEditing ? (
                  <Input
                    type="email"
                    value={editedProfile.email}
                    onChange={(e) => setEditedProfile({ ...editedProfile, email: e.target.value })}
                    className="h-9"
                  />
                ) : (
                  <p className="font-medium">{user.email}</p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-muted-foreground mt-2" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-1">Phone Number</p>
                {isEditing ? (
                  <Input
                    type="tel"
                    value={editedProfile.phoneNumber}
                    onChange={(e) => setEditedProfile({ ...editedProfile, phoneNumber: e.target.value })}
                    className="h-9"
                  />
                ) : (
                  <p className="font-medium">{user.phoneNumber}</p>
                )}
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-5 mb-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Change Password</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsChangingPassword(!isChangingPassword)}
            >
              {isChangingPassword ? <X className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            </Button>
          </div>

          {isChangingPassword && (
            <div className="space-y-3">
              <div>
                <Label htmlFor="currentPassword" className="text-sm">Current Password</Label>
                <div className="relative">
                  <Input
                    id="currentPassword"
                    type={showPasswords.current ? "text" : "password"}
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                    className="h-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswords({ ...showPasswords, current: !showPasswords.current })}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  >
                    {showPasswords.current ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <Label htmlFor="newPassword" className="text-sm">New Password</Label>
                <div className="relative">
                  <Input
                    id="newPassword"
                    type={showPasswords.new ? "text" : "password"}
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    className="h-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  >
                    {showPasswords.new ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <Label htmlFor="confirmPassword" className="text-sm">Confirm New Password</Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showPasswords.confirm ? "text" : "password"}
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    className="h-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  >
                    {showPasswords.confirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button onClick={handlePasswordChange} className="w-full">
                Update Password
              </Button>
            </div>
          )}
        </Card>

        <Button
          variant="destructive"
          className="w-full"
          onClick={() => setLogoutDialogOpen(true)}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </main>

      <AlertDialog open={logoutDialogOpen} onOpenChange={setLogoutDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Logout Confirmation</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to logout? You'll need to sign in again to access your account.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleLogout} className="bg-destructive hover:bg-destructive/90">
              Yes, Logout
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
}
