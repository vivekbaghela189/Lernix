"use client";

import { DashboardLayout, useSemester } from '@/components/dashboard/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MOCK_RESOURCES, Resource } from '@/lib/mock-data';
import { Download, ExternalLink, FileText, HelpCircle, Search, Video } from 'lucide-react';

export default function ResourcesPage() {
  const { semester } = useSemester();
  const filteredResources = MOCK_RESOURCES.filter((resource) => resource.semester === semester);

  return (
    <DashboardLayout role="student">
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-headline font-bold">Resource Library</h1>
            <p className="text-muted-foreground">Curated materials for Semester {semester}.</p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search resources..." className="pl-10" />
          </div>
        </div>

        {filteredResources.length > 0 ? (
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-8 grid w-full grid-cols-4 md:w-[400px]">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="pdf">Notes</TabsTrigger>
              <TabsTrigger value="video">Videos</TabsTrigger>
              <TabsTrigger value="question_bank">Q-Bank</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              <ResourceGrid resources={filteredResources} />
            </TabsContent>
            <TabsContent value="pdf">
              <ResourceGrid resources={filteredResources.filter((resource) => resource.type === 'pdf')} />
            </TabsContent>
            <TabsContent value="video">
              <ResourceGrid resources={filteredResources.filter((resource) => resource.type === 'video')} />
            </TabsContent>
            <TabsContent value="question_bank">
              <ResourceGrid resources={filteredResources.filter((resource) => resource.type === 'question_bank')} />
            </TabsContent>
          </Tabs>
        ) : (
          <div className="rounded-xl bg-muted/20 py-20 text-center">
            <HelpCircle className="mx-auto mb-4 h-12 w-12 text-muted-foreground opacity-50" />
            <h3 className="text-xl font-bold">No resources found</h3>
            <p className="text-muted-foreground">We could not find any resources for Semester {semester} yet.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

function ResourceGrid({ resources }: { resources: Resource[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {resources.map((resource) => (
        <ResourceCard key={resource.id} resource={resource} />
      ))}
    </div>
  );
}

function ResourceCard({ resource }: { resource: Resource }) {
  const icons = {
    pdf: <FileText className="h-8 w-8 text-red-500" />,
    video: <Video className="h-8 w-8 text-blue-500" />,
    question_bank: <HelpCircle className="h-8 w-8 text-orange-500" />,
  };

  return (
    <Card className="group border-none shadow-sm transition-shadow hover:shadow-md">
      <CardHeader className="flex flex-row items-center gap-4 pb-4">
        <div className="rounded-xl bg-muted p-3">{icons[resource.type]}</div>
        <div className="flex-grow">
          <CardTitle className="line-clamp-1 text-base font-bold">{resource.title}</CardTitle>
          <CardDescription>{resource.subject} • Sem {resource.semester} • {resource.source}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mt-2 flex items-center gap-2">
          <Button variant="outline" size="sm" className="w-full">
            <Download className="mr-2 h-4 w-4" /> Download
          </Button>
          <Button variant="ghost" size="icon" className="shrink-0">
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
