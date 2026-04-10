"use client";

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Video, FileText, HelpCircle, Users, BarChart, Settings } from 'lucide-react';

export default function InstructorDashboard() {
  return (
    <DashboardLayout role="instructor">
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-headline font-bold">Instructor Console</h1>
            <p className="text-muted-foreground">Manage your curriculum and student engagement.</p>
          </div>
          <Button className="bg-accent hover:bg-accent/90">
            <Plus className="mr-2 h-4 w-4" /> New Resource
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-none shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Courses</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">4</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Students</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">248</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Resources Shared</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">86</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Engagement</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">72%</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 border-none shadow-sm">
            <CardHeader>
              <CardTitle>Recent Resource Uploads</CardTitle>
              <CardDescription>Keep track of the files you've shared with students.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { title: "Mid-term Imp Questions", type: "PDF", date: "Today", views: 142 },
                  { title: "Network Architecture Video", type: "Video", date: "Yesterday", views: 98 },
                  { title: "Lab Manual v4", type: "PDF", date: "3 days ago", views: 210 }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      {item.type === 'Video' ? <Video className="h-5 w-5 text-accent" /> : <FileText className="h-5 w-5 text-primary" />}
                      <div>
                        <p className="font-medium">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">{item.views}</p>
                      <p className="text-xs text-muted-foreground">views</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <HelpCircle className="mr-3 h-5 w-5" /> Post Announcement
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="mr-3 h-5 w-5" /> Bulk Invite Students
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <BarChart className="mr-3 h-5 w-5" /> Semester Report
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Settings className="mr-3 h-5 w-5" /> Course Settings
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
