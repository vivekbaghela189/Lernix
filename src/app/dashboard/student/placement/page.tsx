"use client";

import Link from 'next/link';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Briefcase, CheckCircle2, ChevronRight, Map, TrendingUp } from 'lucide-react';

const COMPANIES = [
  { name: 'Google', role: 'SDE I', salary: '32 LPA', status: 'Upcoming', tags: ['DSA', 'System Design'] },
  { name: 'Microsoft', role: 'SDE', salary: '28 LPA', status: 'Open', tags: ['OS', 'DBMS'] },
  { name: 'Amazon', role: 'SDE Apprentice', salary: '24 LPA', status: 'Closed', tags: ['Algorithms', 'AWS'] },
];

export default function PlacementPage() {
  return (
    <DashboardLayout role="student">
      <div className="space-y-8 animate-in fade-in duration-500">
        <div>
          <h1 className="text-3xl font-headline font-bold">Placement Preparation</h1>
          <p className="text-muted-foreground">Everything you need to crack your dream job.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="border-none bg-gradient-to-br from-primary to-blue-700 text-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Prep Readiness
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">68%</div>
              <p className="mt-1 text-sm opacity-80">Based on mock tests and coding rounds</p>
              <Button size="sm" variant="secondary" className="mt-4 w-full">
                Start Mock Test
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Applied Companies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-green-500">4 interview shortlists</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Average Salary (CTC)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Rs 12.5 LPA</div>
              <p className="text-xs text-muted-foreground">Current year campus average</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <Briefcase className="h-5 w-5 text-primary" />
              Company Listings
            </h2>
            <div className="space-y-4">
              {COMPANIES.map((company) => (
                <Card key={company.name} className="border-none shadow-sm transition-all hover:border hover:border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-lg font-bold text-primary">
                          {company.name[0]}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold">{company.name}</h3>
                          <p className="text-sm text-muted-foreground">{company.role} • {company.salary}</p>
                        </div>
                      </div>
                      <Badge variant={company.status === 'Open' ? 'default' : company.status === 'Upcoming' ? 'secondary' : 'outline'}>
                        {company.status}
                      </Badge>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {company.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-[10px]">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="mt-6 flex justify-end">
                      <Button variant="ghost" size="sm" className="group">
                        Details <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Prep Checklist</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {['Updated Resume', 'LinkedIn Profile Review', 'Top 100 DSA Problems', 'Core CS Fundamentals', 'Mock HR Interview'].map(
                  (item, index) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 className={cn('h-4 w-4', index < 3 ? 'text-green-500' : 'text-muted')} />
                      <span className={cn('text-sm', index >= 3 && 'text-muted-foreground')}>{item}</span>
                    </div>
                  )
                )}
              </CardContent>
            </Card>

            <Card className="border-accent/20 bg-accent/10 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-accent">
                  <Map className="h-5 w-5" />
                  Roadmap
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-sm">
                  You have a personalized roadmap for <strong>Google SDE</strong>.
                </p>
                <Link href="/dashboard/student/roadmap">
                  <Button size="sm" className="w-full bg-accent text-white hover:bg-accent/90">
                    Continue Prep
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
