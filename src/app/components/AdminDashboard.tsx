import { useState, useEffect } from "react";
import { Users, UserPlus, Trash2, Shield, Mail, Phone, Plus, Wifi, WifiOff, CheckCircle, XCircle, AlertTriangle, GraduationCap } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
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

interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "Counsellor" | "Referrer";
  status: "Active" | "Suspended";
  joinedDate: string;
}

interface AuthorizedUser {
  id: string;
  identifier: string;
  type: "Student" | "Lecturer";
  addedDate: string;
  status: "Pending" | "Registered";
}

type DeleteTarget = { id: string; table: "staff" | "authorized" };

function useConnectionStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);
  return isOnline;
}

/* ─── Add Staff Form ─────────────────────────────────────────────────────── */
function AddStaffForm({ role, onCancel, onAdd }: {
  role: "Counsellor" | "Referrer";
  onCancel: () => void;
  onAdd: (member: Omit<StaffMember, "id" | "joinedDate">) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !phone.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    if (!email.endsWith("@ubids.edu")) {
      toast.error("Email must be a valid @ubids.edu address.");
      return;
    }
    onAdd({ name, email, phone, role, status: "Active" });
    toast.success(`${role} added successfully.`);
    onCancel();
  };

  return (
    <Card className={`p-5 mb-5 border-2 ${role === "Counsellor" ? "bg-blue-50 border-blue-200" : "bg-purple-50 border-purple-200"}`}>
      <h3 className="font-semibold mb-4 text-sm">Add New {role}</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <Label className="text-xs mb-1.5 block">Full Name</Label>
          <Input value={name} onChange={e => setName(e.target.value)} placeholder="Dr. Jane Asante" className="bg-white" />
        </div>
        <div>
          <Label className="text-xs mb-1.5 block">Institutional Email</Label>
          <Input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="jane@ubids.edu" className="bg-white" />
        </div>
        <div>
          <Label className="text-xs mb-1.5 block">Phone Number</Label>
          <Input value={phone} onChange={e => setPhone(e.target.value)} placeholder="024XXXXXXX" className="bg-white" />
        </div>
      </div>
      <div className="flex gap-3 mt-4">
        <Button variant="outline" size="sm" onClick={onCancel}>Cancel</Button>
        <Button
          size="sm"
          className={role === "Counsellor" ? "bg-blue-600 hover:bg-blue-700" : "bg-purple-600 hover:bg-purple-700"}
          onClick={handleSubmit}
        >
          Add {role}
        </Button>
      </div>
    </Card>
  );
}

/* ─── Staff Table ─────────────────────────────────────────────────────────── */
function StaffTable({
  members,
  onToggleStatus,
  onDelete,
}: {
  members: StaffMember[];
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  if (members.length === 0) {
    return (
      <div className="py-10 text-center bg-muted/40 rounded-xl border-2 border-dashed border-muted-foreground/20">
        <p className="text-sm text-muted-foreground">No records yet</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead className="bg-muted/60">
          <tr>
            <th className="text-left p-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Name</th>
            <th className="text-left p-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Email</th>
            <th className="text-left p-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground hidden md:table-cell">Phone</th>
            <th className="text-left p-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Status</th>
            <th className="text-left p-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground hidden sm:table-cell">Joined</th>
            <th className="text-center p-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {members.map((member) => (
            <tr key={member.id} className="hover:bg-muted/30 transition-colors">
              <td className="p-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center shrink-0">
                    <span className="text-indigo-700 text-xs font-bold">{member.name[0]}</span>
                  </div>
                  <span className="font-medium">{member.name}</span>
                </div>
              </td>
              <td className="p-3 text-muted-foreground text-xs">{member.email}</td>
              <td className="p-3 text-muted-foreground text-xs hidden md:table-cell">{member.phone}</td>
              <td className="p-3">
                <button
                  onClick={() => onToggleStatus(member.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border cursor-pointer
                    ${member.status === "Active"
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                      : "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                    }`}
                >
                  {member.status === "Active" ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                  {member.status}
                </button>
              </td>
              <td className="p-3 text-muted-foreground text-xs hidden sm:table-cell">{member.joinedDate}</td>
              <td className="p-3 text-center">
                <button
                  onClick={() => onDelete(member.id)}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-red-500 hover:bg-red-50 hover:text-red-700 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ─── Main Component ──────────────────────────────────────────────────────── */
export function AdminDashboard() {
  const isOnline = useConnectionStatus();
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  const [showAddCounsellor, setShowAddCounsellor] = useState(false);
  const [showAddReferrer, setShowAddReferrer] = useState(false);
  const [showAddAuthorized, setShowAddAuthorized] = useState(false);

  /* New authorized user form state */
  const [newUserType, setNewUserType] = useState<"Student" | "Lecturer">("Student");
  const [newUserIdentifier, setNewUserIdentifier] = useState("");

  const [staffMembers, setStaffMembers] = useState<StaffMember[]>([
    { id: "1", name: "Dr. Mensah", email: "mensah@ubids.edu", phone: "0241234567", role: "Counsellor", status: "Active", joinedDate: "Jan 2024" },
    { id: "2", name: "Mrs. Amoah", email: "amoah@ubids.edu", phone: "0247654321", role: "Counsellor", status: "Active", joinedDate: "Mar 2024" },
    { id: "3", name: "Dr. Acheampong", email: "acheampong@ubids.edu", phone: "0248765432", role: "Referrer", status: "Active", joinedDate: "Sep 2023" },
    { id: "4", name: "Prof. Asante", email: "asante@ubids.edu", phone: "0209988776", role: "Referrer", status: "Suspended", joinedDate: "Feb 2024" },
  ]);

  const [authorizedUsers, setAuthorizedUsers] = useState<AuthorizedUser[]>([
    { id: "1", identifier: "UEB1234567", type: "Student", addedDate: "2024-06-01", status: "Registered" },
    { id: "2", identifier: "UEB2345678", type: "Student", addedDate: "2024-06-03", status: "Pending" },
    { id: "3", identifier: "prof.darko@ubids.edu", type: "Lecturer", addedDate: "2024-05-15", status: "Registered" },
    { id: "4", identifier: "UEB9876543", type: "Student", addedDate: "2024-06-04", status: "Pending" },
  ]);

  const counsellors = staffMembers.filter(m => m.role === "Counsellor");
  const referrers = staffMembers.filter(m => m.role === "Referrer");

  const handleToggleStatus = (id: string) => {
    setStaffMembers(prev =>
      prev.map(m => m.id === id ? { ...m, status: m.status === "Active" ? "Suspended" : "Active" } : m)
    );
    const member = staffMembers.find(m => m.id === id);
    const newStatus = member?.status === "Active" ? "Suspended" : "Active";
    toast.success(`${member?.name} set to ${newStatus}.`);
  };

  const handleAddStaff = (data: Omit<StaffMember, "id" | "joinedDate">) => {
    const now = new Date();
    const joined = now.toLocaleDateString("en-GB", { month: "short", year: "numeric" });
    setStaffMembers(prev => [...prev, { ...data, id: String(Date.now()), joinedDate: joined }]);
  };

  const handleAddAuthorizedUser = () => {
    const id = newUserIdentifier.trim();
    if (!id) { toast.error("Please enter a Student ID or email."); return; }

    if (newUserType === "Student" && !/^UEB\d{7}$/.test(id)) {
      toast.error("Student ID must be in the format UEB followed by 7 digits (e.g. UEB1234567).");
      return;
    }
    if (newUserType === "Lecturer" && !id.endsWith("@ubids.edu")) {
      toast.error("Lecturer email must be a valid @ubids.edu address.");
      return;
    }
    if (authorizedUsers.some(u => u.identifier === id)) {
      toast.error("This identifier is already authorized.");
      return;
    }
    const today = new Date().toISOString().split("T")[0];
    setAuthorizedUsers(prev => [...prev, { id: String(Date.now()), identifier: id, type: newUserType, addedDate: today, status: "Pending" }]);
    toast.success(`${newUserType} authorized. They may now complete registration.`);
    setNewUserIdentifier("");
    setShowAddAuthorized(false);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.table === "staff") {
      setStaffMembers(prev => prev.filter(m => m.id !== deleteTarget.id));
      toast.success("Staff member removed.");
    } else {
      setAuthorizedUsers(prev => prev.filter(u => u.id !== deleteTarget.id));
      toast.success("Authorization revoked.");
    }
    setDeleteTarget(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/60 to-background">
      {/* Indigo Admin Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-[#312e81] via-[#4338ca] to-[#4f46e5] text-white shadow-lg">
        <div className="flex items-center justify-between px-4 py-3.5 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center border border-white/20">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <h1 className="text-base font-bold tracking-tight">Admin Portal</h1>
              <p className="text-xs text-indigo-200 font-medium">UBIDS Counselling — System Management</p>
            </div>
          </div>
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${isOnline ? "bg-emerald-500/20 text-emerald-100 border border-emerald-400/30" : "bg-orange-500/20 text-orange-100 border border-orange-400/30"}`}>
            {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
            {isOnline ? "Online" : "Offline"}
          </span>
        </div>
      </header>

      <main className="px-4 py-6 max-w-7xl mx-auto space-y-6">

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <Card className="p-5 bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-md border-0">
            <p className="text-xs font-medium opacity-80 uppercase tracking-wide mb-1">Counsellors</p>
            <p className="text-3xl font-bold">{counsellors.length}</p>
            <p className="text-xs opacity-70 mt-1">{counsellors.filter(c => c.status === "Active").length} active</p>
          </Card>
          <Card className="p-5 bg-gradient-to-br from-purple-600 to-purple-700 text-white shadow-md border-0">
            <p className="text-xs font-medium opacity-80 uppercase tracking-wide mb-1">Referrers</p>
            <p className="text-3xl font-bold">{referrers.length}</p>
            <p className="text-xs opacity-70 mt-1">{referrers.filter(r => r.status === "Active").length} active</p>
          </Card>
          <Card className="p-5 bg-gradient-to-br from-emerald-600 to-emerald-700 text-white shadow-md border-0">
            <p className="text-xs font-medium opacity-80 uppercase tracking-wide mb-1">Auth. Students</p>
            <p className="text-3xl font-bold">{authorizedUsers.filter(u => u.type === "Student").length}</p>
            <p className="text-xs opacity-70 mt-1">{authorizedUsers.filter(u => u.type === "Student" && u.status === "Registered").length} registered</p>
          </Card>
          <Card className="p-5 bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-md border-0">
            <p className="text-xs font-medium opacity-80 uppercase tracking-wide mb-1">Pending</p>
            <p className="text-3xl font-bold">{authorizedUsers.filter(u => u.status === "Pending").length}</p>
            <p className="text-xs opacity-70 mt-1">awaiting registration</p>
          </Card>
        </div>

        {/* ── Counsellors Management ──────────────────────────────────────── */}
        <Card className="p-6 shadow-xl border border-blue-100 max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-base">Counsellors</h2>
                <p className="text-xs text-muted-foreground">{counsellors.length} registered · {counsellors.filter(c => c.status === "Active").length} active</p>
              </div>
            </div>
            <Button
              onClick={() => { setShowAddCounsellor(!showAddCounsellor); setShowAddReferrer(false); }}
              className="bg-blue-600 hover:bg-blue-700 h-9 text-sm"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Add Counsellor
            </Button>
          </div>

          {showAddCounsellor && (
            <AddStaffForm role="Counsellor" onCancel={() => setShowAddCounsellor(false)} onAdd={handleAddStaff} />
          )}

          <StaffTable
            members={counsellors}
            onToggleStatus={handleToggleStatus}
            onDelete={id => setDeleteTarget({ id, table: "staff" })}
          />
        </Card>

        {/* ── Referrers (Lecturers) Management ───────────────────────────── */}
        <Card className="p-6 shadow-xl border border-purple-100 max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-purple-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-base">Referrers (Lecturers)</h2>
                <p className="text-xs text-muted-foreground">{referrers.length} registered · {referrers.filter(r => r.status === "Active").length} active</p>
              </div>
            </div>
            <Button
              onClick={() => { setShowAddReferrer(!showAddReferrer); setShowAddCounsellor(false); }}
              className="bg-purple-600 hover:bg-purple-700 h-9 text-sm"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Add Referrer
            </Button>
          </div>

          {showAddReferrer && (
            <AddStaffForm role="Referrer" onCancel={() => setShowAddReferrer(false)} onAdd={handleAddStaff} />
          )}

          <StaffTable
            members={referrers}
            onToggleStatus={handleToggleStatus}
            onDelete={id => setDeleteTarget({ id, table: "staff" })}
          />
        </Card>

        {/* ── Provisioning Control (White-List) ──────────────────────────── */}
        <Card className="p-6 shadow-xl border border-emerald-100 max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-base">Provisioning Control</h2>
                <p className="text-xs text-muted-foreground">Pre-authorize students and lecturers before they can register</p>
              </div>
            </div>
            <Button
              onClick={() => setShowAddAuthorized(!showAddAuthorized)}
              className="bg-emerald-600 hover:bg-emerald-700 h-9 text-sm"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Authorize User
            </Button>
          </div>

          {/* Authorization notice */}
          <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-5">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800 leading-relaxed">
              Only users whose Student ID or school email has been pre-authorized here can create an account. Unauthorized IDs will see a <strong>"Registration not authorized"</strong> message.
            </p>
          </div>

          {showAddAuthorized && (
            <Card className="p-5 mb-5 bg-emerald-50 border-2 border-emerald-200">
              <h3 className="font-semibold text-sm mb-4">Authorize New User</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs mb-1.5 block">User Type</Label>
                  <Select value={newUserType} onValueChange={v => setNewUserType(v as "Student" | "Lecturer")}>
                    <SelectTrigger className="bg-white border-emerald-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Student">Student</SelectItem>
                      <SelectItem value="Lecturer">Lecturer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs mb-1.5 block">
                    {newUserType === "Student" ? "Student ID (e.g. UEB1234567)" : "School Email (e.g. name@ubids.edu)"}
                  </Label>
                  <Input
                    value={newUserIdentifier}
                    onChange={e => setNewUserIdentifier(e.target.value)}
                    placeholder={newUserType === "Student" ? "UEB1234567" : "name@ubids.edu"}
                    className="bg-white border-emerald-200"
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <Button variant="outline" size="sm" onClick={() => { setShowAddAuthorized(false); setNewUserIdentifier(""); }}>Cancel</Button>
                <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700" onClick={handleAddAuthorizedUser}>
                  Authorize &amp; Save
                </Button>
              </div>
            </Card>
          )}

          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-sm">
              <thead className="bg-muted/60">
                <tr>
                  <th className="text-left p-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Identifier</th>
                  <th className="text-left p-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Type</th>
                  <th className="text-left p-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Status</th>
                  <th className="text-left p-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground hidden sm:table-cell">Added</th>
                  <th className="text-center p-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Revoke</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {authorizedUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-muted/30 transition-colors">
                    <td className="p-3 font-medium font-mono text-xs">{user.identifier}</td>
                    <td className="p-3">
                      <Badge variant="outline" className={user.type === "Student" ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-purple-50 text-purple-700 border-purple-200"}>
                        {user.type === "Student" ? <UserPlus className="w-3 h-3 mr-1" /> : <GraduationCap className="w-3 h-3 mr-1" />}
                        {user.type}
                      </Badge>
                    </td>
                    <td className="p-3">
                      <Badge className={user.status === "Registered"
                        ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-100 border border-emerald-200"
                        : "bg-amber-100 text-amber-800 hover:bg-amber-100 border border-amber-200"
                      }>
                        {user.status === "Registered" ? <CheckCircle className="w-3 h-3 mr-1" /> : <Mail className="w-3 h-3 mr-1" />}
                        {user.status}
                      </Badge>
                    </td>
                    <td className="p-3 text-xs text-muted-foreground hidden sm:table-cell">{user.addedDate}</td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => setDeleteTarget({ id: user.id, table: "authorized" })}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-red-500 hover:bg-red-50 hover:text-red-700 transition-colors"
                        title="Revoke authorization"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </main>

      {/* Delete / Revoke Confirmation Dialog */}
      <AlertDialog open={!!deleteTarget} onOpenChange={open => !open && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {deleteTarget?.table === "staff" ? "Remove Staff Member?" : "Revoke Authorization?"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {deleteTarget?.table === "staff"
                ? "This will permanently remove the staff member and revoke their portal access. This action cannot be undone."
                : "Revoking authorization will prevent this user from registering. If they have already registered, their account remains active."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-destructive hover:bg-destructive/90"
            >
              {deleteTarget?.table === "staff" ? "Remove" : "Revoke"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
