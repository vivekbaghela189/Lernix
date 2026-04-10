"use client";

import Link from 'next/link';
import { DashboardLayout, useSemester } from '@/components/dashboard/DashboardLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { COMMUNITY_HIGHLIGHTS, FEATURED_COURSES, MOCK_RESOURCES, SUBJECTS_BY_SEM, WEEKLY_FOCUS } from '@/lib/mock-data';
import { ArrowRight, BookOpen, CalendarClock, FileText, Sparkles, Star, Target, Users } from 'lucide-react';

export default function StudentDashboard() {
  const { semester } = useSemester();
  const currentSubjects = SUBJECTS_BY_SEM[semester] || [];
  const semesterResources = MOCK_RESOURCES.filter((resource) => resource.semester === semester);
  const questionBanks = semesterResources.filter((resource) => resource.type === 'question_bank');
  const averageProgress =
    currentSubjects.length > 0
      ? Math.round(currentSubjects.reduce((total, subject) => total + subject.progress, 0) / currentSubjects.length)
      : 0;

  return (
    <DashboardLayout role="student">
      <div className="space-y-6">
        <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[30px] border border-border/70 bg-white p-7 shadow-[0_18px_55px_-38px_rgba(15,23,42,0.16)]">
            <Badge className="rounded-full border-none bg-primary/10 px-3 py-1 text-primary hover:bg-primary/10">
              Semester {semester}
            </Badge>
            <div className="mt-4 space-y-3">
              <h1 className="max-w-3xl font-headline text-3xl font-bold tracking-tight text-foreground md:text-[2.6rem]">
                Keep your coursework and placement prep in one clean flow.
              </h1>
              <p className="max-w-2xl text-base text-muted-foreground">
                Your dashboard brings together subject progress, useful resources, weekly priorities, and roadmap guidance without the clutter.
              </p>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl bg-[#f7f8fb] p-4">
                <p className="text-sm text-muted-foreground">Average progress</p>
                <p className="mt-2 text-3xl font-bold">{averageProgress}%</p>
              </div>
              <div className="rounded-3xl bg-[#f7f8fb] p-4">
                <p className="text-sm text-muted-foreground">Resources this semester</p>
                <p className="mt-2 text-3xl font-bold">{semesterResources.length}</p>
              </div>
              <div className="rounded-3xl bg-[#f7f8fb] p-4">
                <p className="text-sm text-muted-foreground">Active communities</p>
                <p className="mt-2 text-3xl font-bold">{COMMUNITY_HIGHLIGHTS.length}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[30px] border border-border/70 bg-white p-7 shadow-[0_18px_55px_-38px_rgba(15,23,42,0.16)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">AI roadmap</p>
                <h2 className="mt-2 font-headline text-[2rem] font-bold leading-tight">Weekly direction is ready</h2>
              </div>
              <div className="rounded-2xl bg-primary/10 p-2.5 text-primary">
                <Sparkles className="h-5 w-5" />
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Your roadmap is aligned to semester workload, revision windows, and interview preparation.
            </p>

            <div className="mt-6 rounded-3xl bg-[#f7f8fb] p-5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-foreground">Target completion</span>
                <span className="font-semibold text-primary">78% on pace</span>
              </div>
              <Progress value={78} className="mt-3 h-2.5" />
              <p className="mt-4 text-sm text-muted-foreground">
                Focus next on SQL revision, graphs practice, and one resume update.
              </p>
            </div>

            <Link href="/dashboard/student/roadmap" className="mt-6 inline-flex">
              <Button className="rounded-full bg-primary px-5 text-primary-foreground hover:bg-primary/90">
                Open roadmap
              </Button>
            </Link>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <Card className="rounded-[28px] border border-border/70 bg-white shadow-[0_18px_55px_-38px_rgba(15,23,42,0.14)]">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <BookOpen className="h-5 w-5 text-primary" />
                Syllabus progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Semester {semester}</span>
                <span className="font-semibold">{averageProgress}% complete</span>
              </div>
              <Progress value={averageProgress} className="h-2.5" />
              <p className="text-sm leading-6 text-muted-foreground">Track every subject without losing sight of placement-focused work.</p>
            </CardContent>
          </Card>

          <Card className="rounded-[28px] border border-border/70 bg-white shadow-[0_18px_55px_-38px_rgba(15,23,42,0.14)]">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <FileText className="h-5 w-5 text-primary" />
                Resource stack
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {semesterResources.slice(0, 3).map((resource) => (
                <div key={resource.id} className="rounded-2xl bg-[#f7f8fb] p-4">
                  <p className="font-medium">{resource.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{resource.source}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-[28px] border border-border/70 bg-white shadow-[0_18px_55px_-38px_rgba(15,23,42,0.14)]">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Target className="h-5 w-5 text-primary" />
                Placement pulse
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">3 priorities</p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Aptitude drill, one mock interview, and finish your current project milestone.
              </p>
              <Link href="/dashboard/student/placement" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                View placement prep
                <ArrowRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-4 xl:grid-cols-[1fr_0.92fr]">
          <Card className="rounded-[30px] border border-border/70 bg-white shadow-[0_18px_55px_-38px_rgba(15,23,42,0.14)]">
            <CardHeader>
              <CardTitle>Current subjects</CardTitle>
              <CardDescription>Your semester curriculum with live completion tracking</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {currentSubjects.map((subject) => (
                <Link
                  key={subject.code}
                  href="/dashboard/student/syllabus"
                  className="block rounded-3xl border border-border/60 bg-[#fcfcfd] p-5 transition hover:border-primary/30 hover:bg-[#f8f9fb]"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold">{subject.name}</p>
                      <p className="text-sm text-muted-foreground">{subject.code} • {subject.credits} credits</p>
                    </div>
                    <div className="min-w-[180px]">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Progress</span>
                        <span>{subject.progress}%</span>
                      </div>
                      <Progress value={subject.progress} className="mt-2 h-2" />
                    </div>
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card className="rounded-[30px] border border-border/70 bg-white shadow-[0_18px_55px_-38px_rgba(15,23,42,0.14)]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarClock className="h-5 w-5 text-primary" />
                  Weekly focus
                </CardTitle>
                <CardDescription>Small actions that keep your semester and interview prep aligned</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {WEEKLY_FOCUS.map((item) => (
                  <div key={item.title} className="flex items-center justify-between rounded-2xl bg-[#f7f8fb] p-4">
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.type}</p>
                    </div>
                    <Badge variant="secondary" className="rounded-full bg-white text-foreground shadow-none">
                      Due {item.due}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-[30px] border border-border/70 bg-white shadow-[0_18px_55px_-38px_rgba(15,23,42,0.14)]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Community highlights
                </CardTitle>
                <CardDescription>Join spaces where peers and mentors are actively sharing prep resources</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {COMMUNITY_HIGHLIGHTS.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-border/60 bg-[#fcfcfd] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium">{item.title}</p>
                      <Badge variant="outline" className="rounded-full bg-white">
                        {item.category}
                      </Badge>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{item.members} members active this week</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-[0.92fr_1.08fr]">
          <Card className="rounded-[30px] border border-border/70 bg-white shadow-[0_18px_55px_-38px_rgba(15,23,42,0.14)]">
            <CardHeader>
              <CardTitle>Important question banks</CardTitle>
              <CardDescription>Quick exam-focused resources for Semester {semester}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {questionBanks.length > 0 ? (
                questionBanks.map((resource) => (
                  <div key={resource.id} className="rounded-3xl bg-[#f7f8fb] p-5">
                    <p className="font-semibold">{resource.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">Uploaded by {resource.source}</p>
                    <Button variant="link" className="mt-2 h-auto p-0 text-primary">
                      Review now
                    </Button>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No question banks are available for this semester yet.</p>
              )}
            </CardContent>
          </Card>

          <Card className="rounded-[30px] border border-border/70 bg-white shadow-[0_18px_55px_-38px_rgba(15,23,42,0.14)]">
            <CardHeader>
              <CardTitle>Recommended next course</CardTitle>
              <CardDescription>A cleaner recommendation block tied to your current goals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-hidden rounded-[28px] border border-border/70 bg-[#fcfcfd]">
                <div className="border-b border-border/60 bg-[#faf7f2] p-6">
                  <Badge className="rounded-full border-none bg-primary/10 text-primary hover:bg-primary/10">
                    {FEATURED_COURSES[0].badge}
                  </Badge>
                  <h3 className="mt-4 font-headline text-2xl font-bold leading-tight">{FEATURED_COURSES[0].title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{FEATURED_COURSES[0].outcome}</p>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-semibold text-[#8b4309]">{FEATURED_COURSES[0].rating}</span>
                    <Star className="h-4 w-4 fill-[#f69c08] text-[#f69c08]" />
                    <span className="text-muted-foreground">({FEATURED_COURSES[0].reviews})</span>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {FEATURED_COURSES[0].duration} • {FEATURED_COURSES[0].learners} learners
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Button className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">Continue path</Button>
                    <Button variant="outline" className="rounded-full border-border/70">View details</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </DashboardLayout>
  );
}
