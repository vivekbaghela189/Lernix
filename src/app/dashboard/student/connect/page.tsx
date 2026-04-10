"use client";

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, Users, ThumbsUp, Share2, Send } from 'lucide-react';

const POSTS = [
  {
    author: "Alex Rivers",
    role: "Senior (CS)",
    time: "2 hours ago",
    content: "Just finished a mock interview with an AWS SDE. If anyone needs tips on System Design rounds, feel free to reach out!",
    likes: 24,
    comments: 8,
    avatar: "AR"
  },
  {
    author: "Sara Jenkins",
    role: "Sophomore (IT)",
    time: "5 hours ago",
    content: "Has anyone started the OS project? I'm stuck on the process scheduling part.",
    likes: 12,
    comments: 15,
    avatar: "SJ"
  }
];

export default function ConnectPage() {
  return (
    <DashboardLayout role="student">
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-headline font-bold">Connect</h1>
            <p className="text-muted-foreground">Collaborate with peers and mentors across campus.</p>
          </div>
          <Button className="bg-primary">
            <Users className="mr-2 h-4 w-4" /> Find Mentors
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-none shadow-sm">
              <CardContent className="p-4 flex gap-4">
                <Avatar className="h-10 w-10">
                  <AvatarFallback>C</AvatarFallback>
                </Avatar>
                <div className="flex-grow space-y-3">
                  <Input placeholder="Share something with your campus..." className="border-none bg-muted/50 focus-visible:ring-0" />
                  <div className="flex justify-end">
                    <Button size="sm"><Send className="mr-2 h-4 w-4" /> Post</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              {POSTS.map((post, idx) => (
                <Card key={idx} className="border-none shadow-sm">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <Avatar>
                      <AvatarFallback>{post.avatar}</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-sm font-bold">{post.author}</CardTitle>
                        <Badge variant="secondary" className="text-[10px] h-4">{post.role}</Badge>
                      </div>
                      <CardDescription className="text-xs">{post.time}</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm leading-relaxed">{post.content}</p>
                    <div className="flex items-center gap-6 pt-4 border-t">
                      <button className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors">
                        <ThumbsUp className="h-4 w-4" /> {post.likes}
                      </button>
                      <button className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors">
                        <MessageSquare className="h-4 w-4" /> {post.comments}
                      </button>
                      <button className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors ml-auto">
                        <Share2 className="h-4 w-4" /> Share
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Trending Topics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {["#PlacementPrep", "#GoogleInterview", "#ReactWorkshop", "#FinalProjects"].map(tag => (
                  <div key={tag} className="flex items-center justify-between text-sm hover:bg-muted/50 p-2 rounded cursor-pointer group">
                    <span className="font-medium text-primary group-hover:underline">{tag}</span>
                    <span className="text-xs text-muted-foreground">1.2k posts</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Suggested Connections</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: "Dr. Elena Gilbert", sub: "Expert in AI" },
                  { name: "Mark Wilson", sub: "SDE @ Microsoft" },
                  { name: "Campus Hub Team", sub: "Announcements" }
                ].map((user, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="text-xs">
                        <p className="font-bold">{user.name}</p>
                        <p className="text-muted-foreground">{user.sub}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary h-7 px-2">Follow</Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
