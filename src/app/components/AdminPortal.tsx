import { useState } from "react";
import { ArrowLeft, Users, BarChart3, Settings, Shield, UserPlus, Search, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Label } from "./ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";

interface AdminPortalProps {
  onBack: () => void;
}

export function AdminPortal({ onBack }: AdminPortalProps) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#4F46E5] text-primary-foreground shadow-md">
        <div className="flex items-center justify-between p-4">
          <button onClick={onBack} className="p-1">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="text-center">
            <h1 className="font-semibold">Admin Dashboard</h1>
            <p className="text-xs opacity-90">System Administrator</p>
          </div>
          <div className="w-8"></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto pb-24">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full grid grid-cols-4 rounded-none border-b bg-muted/50 h-auto p-0">
            <TabsTrigger value="overview" className="flex flex-col items-center py-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[#4F46E5]">
              <BarChart3 className="w-4 h-4 mb-1" />
              <span className="text-[10px]">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="counsellors" className="flex flex-col items-center py-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[#4F46E5]">
              <Shield className="w-4 h-4 mb-1" />
              <span className="text-[10px]">Staff</span>
            </TabsTrigger>
            <TabsTrigger value="referrals" className="flex flex-col items-center py-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[#4F46E5]">
              <Users className="w-4 h-4 mb-1" />
              <span className="text-[10px]">Referrals</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex flex-col items-center py-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[#4F46E5]">
              <Settings className="w-4 h-4 mb-1" />
              <span className="text-[10px]">Settings</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="p-4 max-w-lg mx-auto m-0 space-y-6">
            <h2 className="font-semibold text-lg">System Status</h2>
            
            <div className="grid grid-cols-2 gap-3">
              <Card className="p-4 bg-indigo-50 border-indigo-100">
                <div className="text-3xl font-bold text-indigo-700">142</div>
                <div className="text-sm text-indigo-900 mt-1">Active Students</div>
              </Card>
              <Card className="p-4 bg-indigo-50 border-indigo-100">
                <div className="text-3xl font-bold text-indigo-700">4</div>
                <div className="text-sm text-indigo-900 mt-1">Counsellors</div>
              </Card>
              <Card className="p-4 bg-indigo-50 border-indigo-100">
                <div className="text-3xl font-bold text-indigo-700">89</div>
                <div className="text-sm text-indigo-900 mt-1">Sessions (Month)</div>
              </Card>
              <Card className="p-4 bg-orange-50 border-orange-100">
                <div className="text-3xl font-bold text-orange-700">12</div>
                <div className="text-sm text-orange-900 mt-1">Pending Referrals</div>
              </Card>
            </div>

            <Card className="p-4">
              <h3 className="font-medium mb-4">Recent Activity</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm border-b pb-2">
                  <span>New referral submitted</span>
                  <span className="text-muted-foreground text-xs">10 mins ago</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b pb-2">
                  <span>Dr. Mensah logged in</span>
                  <span className="text-muted-foreground text-xs">1 hour ago</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>System backup completed</span>
                  <span className="text-muted-foreground text-xs">5 hours ago</span>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="counsellors" className="p-4 max-w-lg mx-auto m-0 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-lg">Manage Staff</h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-[#4F46E5] hover:bg-[#4F46E5]/90">
                    <UserPlus className="w-4 h-4 mr-2" /> Add Counsellor
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add New Counsellor</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" placeholder="Dr. Jane Doe" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="jdoe@ubids.edu.gh" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Initial Password</Label>
                      <Input id="password" type="password" />
                    </div>
                    <Button className="w-full bg-[#4F46E5]">Create Account</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search staff..." className="pl-9" />
            </div>

            <div className="space-y-3">
              <Card className="p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold">M</div>
                  <div>
                    <h3 className="font-medium">Dr. Mensah</h3>
                    <p className="text-xs text-muted-foreground">Lead Counsellor</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
              </Card>
              <Card className="p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold">A</div>
                  <div>
                    <h3 className="font-medium">Mrs. Amoah</h3>
                    <p className="text-xs text-muted-foreground">Career Advisor</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="referrals" className="p-4 max-w-lg mx-auto m-0 space-y-4">
            <h2 className="font-semibold text-lg">Referral Management</h2>
            <p className="text-sm text-muted-foreground">Assign incoming referrals to counsellors.</p>
            
            <div className="space-y-3">
              <Card className="p-4 border-l-4 border-l-orange-400">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium">David O. (UB/2022/111)</h3>
                  <Badge variant="outline" className="text-orange-600 border-orange-200 bg-orange-50">High Priority</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-3">Referred by: Dr. Acheampong (Dean)</p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">View Details</Button>
                  <Button size="sm" className="flex-1 bg-[#4F46E5]">Assign</Button>
                </div>
              </Card>

              <Card className="p-4 border-l-4 border-l-blue-400">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium">Janet K. (UB/2023/045)</h3>
                  <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50">Low Priority</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-3">Referred by: Mr. Osei (Lecturer)</p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">View Details</Button>
                  <Button size="sm" className="flex-1 bg-[#4F46E5]">Assign</Button>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="p-4 max-w-lg mx-auto m-0 space-y-4">
            <h2 className="font-semibold text-lg">System Settings</h2>
            
            <Card className="divide-y">
              <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-muted/50">
                <div>
                  <h3 className="font-medium text-sm">Notification Defaults</h3>
                  <p className="text-xs text-muted-foreground">Email and SMS templates</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-muted/50">
                <div>
                  <h3 className="font-medium text-sm">Academic Calendar</h3>
                  <p className="text-xs text-muted-foreground">Set term dates and holidays</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-muted/50">
                <div>
                  <h3 className="font-medium text-sm">Privacy & Security</h3>
                  <p className="text-xs text-muted-foreground">Data retention policies</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-muted/50">
                <div>
                  <h3 className="font-medium text-sm">Data Export</h3>
                  <p className="text-xs text-muted-foreground">Download system reports</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
