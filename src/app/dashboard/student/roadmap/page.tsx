"use client";

import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sparkles, Loader2, BookOpen, Target, CheckCircle2 } from 'lucide-react';
import { generatePersonalizedRoadmap } from '@/ai/flows/personalized-roadmap-generation';
import { DEPARTMENTS, BRANCHES, SEMESTERS } from '@/lib/mock-data';

export default function RoadmapPage() {
  const [loading, setLoading] = useState(false);
  const [dept, setDept] = useState("");
  const [branch, setBranch] = useState("");
  const [semester, setSemester] = useState<number>(3);
  const [company, setCompany] = useState("");
  const [roadmap, setRoadmap] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setRoadmap(null);
    try {
      const result = await generatePersonalizedRoadmap({
        department: dept,
        branch: branch,
        semester: semester,
        desiredCompany: company
      });
      setRoadmap(result.roadmap);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout role="student">
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
            <Sparkles className="h-4 w-4" />
            Powered by GenAI
          </div>
          <h1 className="text-4xl font-headline font-bold">Personalized Career Roadmap</h1>
          <p className="text-muted-foreground text-lg">Generate a semester-wise plan to crack your dream company.</p>
        </div>

        {!roadmap ? (
          <Card className="border-none shadow-xl">
            <CardHeader>
              <CardTitle>Tell us about your goals</CardTitle>
              <CardDescription>Fill in your details to get a customized study path.</CardDescription>
            </CardHeader>
            <form onSubmit={handleGenerate}>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Department</Label>
                    <Select onValueChange={setDept} value={dept}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Department" />
                      </SelectTrigger>
                      <SelectContent>
                        {DEPARTMENTS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Branch</Label>
                    <Select onValueChange={setBranch} value={branch} disabled={!dept}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Branch" />
                      </SelectTrigger>
                      <SelectContent>
                        {dept && BRANCHES[dept]?.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Current Semester</Label>
                    <Select onValueChange={(v) => setSemester(Number(v))} value={String(semester)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Semester" />
                      </SelectTrigger>
                      <SelectContent>
                        {SEMESTERS.map(s => <SelectItem key={s} value={String(s)}>Semester {s}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Desired Company</Label>
                    <Input 
                      placeholder="e.g. Google, Microsoft, Amazon..." 
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full py-6 bg-primary text-lg" 
                  type="submit" 
                  disabled={loading || !dept || !branch || !company}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Generating Your Path...
                    </>
                  ) : (
                    "Generate Roadmap"
                  )}
                </Button>
              </CardFooter>
            </form>
          </Card>
        ) : (
          <div className="space-y-6 animate-in zoom-in-95 duration-500">
            <div className="flex justify-between items-center">
              <Button variant="outline" onClick={() => setRoadmap(null)}>Start Over</Button>
              <Button className="bg-primary">Download PDF</Button>
            </div>
            
            <Card className="border-none shadow-2xl overflow-hidden">
              <div className="bg-primary p-8 text-primary-foreground">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-12 w-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <Target className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{company} Career Roadmap</h2>
                    <p className="opacity-80">{branch} • Semester {semester}</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-8">
                <div className="prose prose-blue max-w-none prose-p:text-muted-foreground prose-headings:text-primary">
                  <div className="whitespace-pre-wrap leading-relaxed text-lg">
                    {roadmap}
                  </div>
                </div>
                
                <div className="mt-12 pt-8 border-t grid md:grid-cols-3 gap-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-1" />
                    <div>
                      <p className="font-bold text-sm">Suggested Subjects</p>
                      <p className="text-xs text-muted-foreground">Focus core concepts first</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-1" />
                    <div>
                      <p className="font-bold text-sm">Skill Gaps</p>
                      <p className="text-xs text-muted-foreground">Identify and bridge skills</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-1" />
                    <div>
                      <p className="font-bold text-sm">Actionable Tasks</p>
                      <p className="text-xs text-muted-foreground">Daily/Weekly milestones</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
