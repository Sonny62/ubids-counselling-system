import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { LogIn, Eye, EyeOff, User, Users, UserCog, Shield } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "sonner";

type UserRole = "student" | "counsellor" | "referrer" | "admin";

export function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [role, setRole] = useState<UserRole>("student");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const getRoleInfo = (role: UserRole) => {
    switch (role) {
      case "student":
        return {
          icon: User,
          label: "Student Portal",
          placeholder: "Student ID (e.g., UEB1234567)",
          color: "text-blue-600",
          bgColor: "bg-blue-50 border-blue-200"
        };
      case "counsellor":
        return {
          icon: Users,
          label: "Counsellor Portal",
          placeholder: "Email Address",
          color: "text-teal-600",
          bgColor: "bg-teal-50 border-teal-200"
        };
      case "referrer":
        return {
          icon: UserCog,
          label: "Referrer/Staff Portal",
          placeholder: "Staff Email Address",
          color: "text-purple-600",
          bgColor: "bg-purple-50 border-purple-200"
        };
      case "admin":
        return {
          icon: Shield,
          label: "Admin Portal",
          placeholder: "Admin Email",
          color: "text-red-600",
          bgColor: "bg-red-50 border-red-200"
        };
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const success = await login(identifier, password);

      if (success) {
        toast.success(`Welcome! Logging into ${getRoleInfo(role).label}`);

        // Route based on role
        switch (role) {
          case "student":
            navigate("/dashboard");
            break;
          case "counsellor":
            navigate("/counsellor");
            break;
          case "referrer":
            navigate("/referral");
            break;
          case "admin":
            navigate("/admin");
            break;
        }
      } else {
        toast.error("Invalid credentials. Please try again.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const roleInfo = getRoleInfo(role);
  const RoleIcon = roleInfo.icon;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-background flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-white text-3xl font-bold">U</span>
            </div>
            <h1 className="text-2xl font-bold mb-1">UBIDS Counselling Portal</h1>
            <p className="text-sm text-muted-foreground">Secure Access to Student Wellness Services</p>
          </div>

          <Card className="p-6 shadow-xl border-2">
            <div className="mb-6">
              <Label htmlFor="role" className="text-base font-semibold mb-3 block">
                Select Your Role
              </Label>
              <Select value={role} onValueChange={(value) => setRole(value as UserRole)}>
                <SelectTrigger className="h-12 text-base">
                  <SelectValue placeholder="Choose your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>Student</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="counsellor">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>Counsellor</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="referrer">
                    <div className="flex items-center gap-2">
                      <UserCog className="w-4 h-4" />
                      <span>Referrer/Staff</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="admin">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4" />
                      <span>Administrator</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className={`p-4 rounded-lg mb-6 border-2 ${roleInfo.bgColor}`}>
              <div className="flex items-center gap-3 mb-2">
                <RoleIcon className={`w-5 h-5 ${roleInfo.color}`} />
                <span className={`font-semibold ${roleInfo.color}`}>{roleInfo.label}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                {role === "student" && "Access appointment booking and counselling services"}
                {role === "counsellor" && "Manage sessions and view your virtual waiting room"}
                {role === "referrer" && "Refer students and track referral status"}
                {role === "admin" && "Full system administration and user management"}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="identifier">
                  {role === "student" ? "Student ID" : "Email Address"}
                </Label>
                <Input
                  id="identifier"
                  type="text"
                  placeholder={roleInfo.placeholder}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-12 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember"
                    checked={rememberMe}
                    onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  />
                  <label
                    htmlFor="remember"
                    className="text-sm text-muted-foreground cursor-pointer"
                  >
                    Remember me
                  </label>
                </div>
                <Link
                  to="/forgot-password"
                  className="text-sm text-primary hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-base font-semibold"
                disabled={isLoading}
              >
                {isLoading ? (
                  "Signing in..."
                ) : (
                  <>
                    <LogIn className="w-5 h-5 mr-2" />
                    Sign In to {roleInfo.label}
                  </>
                )}
              </Button>
            </form>

            {role === "student" && (
              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  First time here?{" "}
                  <Link to="/register" className="text-primary font-medium hover:underline">
                    Create Student Account
                  </Link>
                </p>
              </div>
            )}
          </Card>

          <div className="mt-6 text-center space-y-2">
            <p className="text-xs text-muted-foreground flex items-center justify-center gap-2">
              <Shield className="w-3 h-3" />
              Your data is private and secure. We never share your information.
            </p>
            <p className="text-xs text-slate-500">
              University of Business and Integrated Development Studies
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
