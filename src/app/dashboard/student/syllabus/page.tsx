"use client";

import { DashboardLayout, useSemester } from '@/components/dashboard/DashboardLayout';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SUBJECTS_BY_SEM } from '@/lib/mock-data';
import { BookOpen, CheckCircle2, FileText } from 'lucide-react';

export default function SyllabusPage() {
  const { semester } = useSemester();
  const subjects = SUBJECTS_BY_SEM[semester] || [];

  return (
    <DashboardLayout role="student">
      <div className="space-y-8 animate-in fade-in duration-500">
        <div>
          <h1 className="text-3xl font-headline font-bold">Semester Syllabus</h1>
          <p className="text-muted-foreground">Detailed course breakdown for Semester {semester} - Computer Science.</p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {subjects.length > 0 ? (
              subjects.map((subject, index) => (
                <Card key={subject.code} className="overflow-hidden border-none shadow-sm">
                  <CardHeader className="bg-primary/5 pb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-xl text-primary">{subject.name}</CardTitle>
                        <CardDescription>{subject.code} • {subject.progress}% tracked</CardDescription>
                      </div>
                      <Badge variant="outline">Credits: {subject.credits}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <Accordion type="single" collapsible className="w-full">
                      {subject.units.map((unit, unitIndex) => (
                        <AccordionItem key={unit.title} value={`item-${index}-${unitIndex}`}>
                          <AccordionTrigger className="hover:no-underline">
                            <div className="flex items-center gap-3">
                              <BookOpen className="h-4 w-4 text-muted-foreground" />
                              <span className="font-semibold">{unit.title}</span>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <ul className="space-y-2 pl-7">
                              {unit.topics.map((topic) => (
                                <li key={topic} className="flex items-center gap-2 text-muted-foreground">
                                  <CheckCircle2 className="h-3 w-3 text-green-500" />
                                  {topic}
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="rounded-xl bg-muted/20 py-20 text-center">
                <BookOpen className="mx-auto mb-4 h-12 w-12 text-muted-foreground opacity-50" />
                <h3 className="text-xl font-bold">Syllabus not available</h3>
                <p className="text-muted-foreground">We are still updating the curriculum for Semester {semester}.</p>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Total Credits</span>
                  <span className="font-bold">{subjects.reduce((acc, subject) => acc + subject.credits, 0)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subject Count</span>
                  <span className="font-bold">{subjects.length}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Current Semester</span>
                  <span className="font-bold">{semester}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none bg-accent text-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FileText className="h-5 w-5" />
                  Exam Schedule
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <p className="font-bold">Mid-Sem Exams</p>
                  <p className="opacity-80">Tentative: Week 8</p>
                </div>
                <div className="text-sm">
                  <p className="font-bold">End-Sem Exams</p>
                  <p className="opacity-80">Tentative: Week 16</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
