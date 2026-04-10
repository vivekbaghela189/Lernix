"use client";

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShieldCheck, UserPlus, FileEdit, Settings, Database, Activity } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <DashboardLayout role="admin">
      <div className="space-y-8 animate-in fade-in duration-500">
        <div>
          <h1 className="text-3xl font-headline font-bold">Admin Headquarters</h1>
          <p className="text-muted-foreground">Manage system-wide configuration and security.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-none shadow-md bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Platform Users</CardTitle>
              <Activity className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12,842</div>
              <p className="text-xs text-green-500">+4% from last month</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Syllabus Updates</CardTitle>
              <FileEdit className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">45</div>
              <p className="text-xs text-muted-foreground">Pending review</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Server Status</CardTitle>
              <Database className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Healthy</div>
              <p className="text-xs text-muted-foreground">Uptime 99.9%</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Security Alerts</CardTitle>
              <ShieldCheck className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">All systems secure</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Management Tools</CardTitle>
              <CardDescription>Core administrative functions</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <Button className="h-24 flex flex-col items-center justify-center gap-2" variant="outline">
                <UserPlus className="h-6 w-6" />
                <span>Add Instructor</span>
              </Button>
              <Button className="h-24 flex flex-col items-center justify-center gap-2" variant="outline">
                <FileEdit className="h-6 w-6" />
                <span>Update Syllabi</span>
              </Button>
              <Button className="h-24 flex flex-col items-center justify-center gap-2" variant="outline">
                <Database className="h-6 w-6" />
                <span>Backup Data</span>
              </Button>
              <Button className="h-24 flex flex-col items-center justify-center gap-2" variant="outline">
                <Settings className="h-6 w-6" />
                <span>Platform Config</span>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Recent Activity Log</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  "Instructor 'Smith' uploaded a new resource",
                  "Admin 'Jane' updated the CS branch syllabus",
                  "New student registered in School of Management",
                  "System-wide backup completed successfully"
                ].map((log, i) => (
                  <div key={i} className="flex items-center gap-4 py-2 border-b last:border-0">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <p className="text-sm">{log}</p>
                    <span className="text-xs text-muted-foreground ml-auto">{i * 2 + 5}m ago</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
