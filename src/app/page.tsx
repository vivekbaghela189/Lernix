import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  CAMPUS_METRICS,
  FEATURED_COURSES,
  HOMEPAGE_CATEGORIES,
  STUDENT_STORIES,
  TRUSTED_BY,
} from '@/lib/mock-data';
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CirclePlay,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-[72px]">
        <section className="border-b border-border/70 bg-white">
          <div className="section-shell grid gap-10 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-16">
            <div className="space-y-7">
              <Badge className="rounded-full border border-primary/15 bg-primary/10 px-4 py-1 text-primary hover:bg-primary/10">
                Marketplace-style learning, built for campus outcomes
              </Badge>
              <div className="space-y-4">
                <h1 className="max-w-3xl font-headline text-4xl font-bold leading-tight md:text-6xl">
                  Learn the skills that actually move you from semester stress to placement confidence.
                </h1>
                <p className="max-w-2xl text-lg text-muted-foreground">
                  LerniX brings together structured courses, semester-aligned resources, mentorship, and dashboard tracking in a
                  cleaner experience inspired by modern learning marketplaces.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link href="/signup">
                  <Button size="lg" className="rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary/90">
                    Start learning
                  </Button>
                </Link>
                <Link href="/dashboard/student">
                  <Button size="lg" variant="outline" className="rounded-full px-6">
                    Open student demo
                  </Button>
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="surface-panel p-5">
                  <p className="text-sm font-semibold text-primary">Hands-on paths</p>
                  <p className="mt-2 text-sm text-muted-foreground">Course tracks combine video lessons, notes, quizzes, and action plans.</p>
                </div>
                <div className="surface-panel p-5">
                  <p className="text-sm font-semibold text-primary">Mentor context</p>
                  <p className="mt-2 text-sm text-muted-foreground">Know which roadmap, resource, and community group matters next.</p>
                </div>
                <div className="surface-panel p-5">
                  <p className="text-sm font-semibold text-primary">Clear progress</p>
                  <p className="mt-2 text-sm text-muted-foreground">Keep academics and placement prep visible inside one dashboard.</p>
                </div>
              </div>
            </div>

            <div className="surface-panel overflow-hidden">
              <div className="border-b border-border/70 bg-[#1c1d1f] px-6 py-5 text-white">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-white/70">Featured learning path</p>
                    <h2 className="mt-2 font-headline text-2xl font-bold">Full-Stack Placement Accelerator</h2>
                    <p className="mt-2 text-sm text-white/75">
                      A guided path covering web dev, DSA, projects, resume review, and hiring-focused checkpoints.
                    </p>
                  </div>
                  <Badge className="rounded-full border-none bg-primary text-white hover:bg-primary">Bestseller</Badge>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-white/80">
                  <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-current text-[#f69c08]" /> 4.8 instructor rating</span>
                  <span>48,200 learners</span>
                  <span>28.5 total hours</span>
                </div>
              </div>

              <div className="grid gap-4 bg-white p-6">
                <div className="rounded-3xl bg-muted p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">This week</p>
                      <p className="mt-1 text-2xl font-bold">78% on track</p>
                    </div>
                    <div className="rounded-full bg-primary/10 p-3 text-primary">
                      <Sparkles className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-white p-4">
                      <p className="text-sm font-medium">Career sprint</p>
                      <p className="mt-1 text-sm text-muted-foreground">Resume polish and SQL revision scheduled for Friday.</p>
                    </div>
                    <div className="rounded-2xl bg-white p-4">
                      <p className="text-sm font-medium">Semester sync</p>
                      <p className="mt-1 text-sm text-muted-foreground">DBMS and OS resources mapped to Semester 4 progress.</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-border/70 p-4">
                    <BookOpen className="h-5 w-5 text-primary" />
                    <p className="mt-3 text-sm font-semibold">24 lessons</p>
                    <p className="mt-1 text-sm text-muted-foreground">Concept videos plus revision notes.</p>
                  </div>
                  <div className="rounded-2xl border border-border/70 p-4">
                    <CirclePlay className="h-5 w-5 text-primary" />
                    <p className="mt-3 text-sm font-semibold">6 mock rounds</p>
                    <p className="mt-1 text-sm text-muted-foreground">Interview and project reviews with mentors.</p>
                  </div>
                  <div className="rounded-2xl border border-border/70 p-4">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    <p className="mt-3 text-sm font-semibold">Certificate path</p>
                    <p className="mt-1 text-sm text-muted-foreground">Track completion and showcase milestones.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border/70 bg-[#f7f9fa] py-8">
          <div className="section-shell">
            <p className="text-center text-sm font-medium text-muted-foreground">
              Trusted by learners preparing for interviews, internships, and campus placements at teams including
            </p>
            <div className="mt-5 grid grid-cols-2 gap-4 text-center text-sm font-semibold text-foreground/70 sm:grid-cols-3 lg:grid-cols-6">
              {TRUSTED_BY.map((company) => (
                <div key={company} className="rounded-2xl border border-border/60 bg-white px-4 py-3">
                  {company}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="py-16 lg:py-20">
          <div className="section-shell">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow">Top categories</p>
                <h2 className="mt-2 font-headline text-3xl font-bold">A cleaner catalog for academic and career learning</h2>
              </div>
              <p className="max-w-xl text-sm text-muted-foreground">
                The new structure makes LerniX feel less like a student project and more like a real course marketplace with sharper hierarchy and clearer browsing.
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {HOMEPAGE_CATEGORIES.map((category) => (
                <Card key={category.title} className="surface-panel border-0">
                  <CardContent className="p-6">
                    <p className="font-headline text-xl font-bold">{category.title}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{category.highlight}</p>
                    <p className="mt-6 text-sm font-semibold text-primary">{category.learners}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="border-y border-border/70 bg-[#fff7f0] py-16 lg:py-20">
          <div className="section-shell">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="space-y-5">
                <p className="eyebrow">What changed</p>
                <h2 className="font-headline text-3xl font-bold">A learning marketplace feel, without losing the campus workflow</h2>
                <p className="text-muted-foreground">
                  Instead of a generic landing page, the platform now leads with stronger course discovery, social proof, outcomes, and cleaner entry points into the dashboard experience.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {CAMPUS_METRICS.map((metric) => (
                    <div key={metric.label} className="rounded-3xl bg-white p-5 shadow-sm">
                      <p className="text-3xl font-bold text-primary">{metric.value}</p>
                      <p className="mt-2 text-sm text-muted-foreground">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="surface-panel p-6 lg:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-muted p-5">
                    <BadgeCheck className="h-6 w-6 text-primary" />
                    <h3 className="mt-4 font-semibold">Course-first discovery</h3>
                    <p className="mt-2 text-sm text-muted-foreground">Featured tracks, categories, pricing, ratings, and learning outcomes are easier to scan.</p>
                  </div>
                  <div className="rounded-3xl bg-muted p-5">
                    <Users className="h-6 w-6 text-primary" />
                    <h3 className="mt-4 font-semibold">Better student trust signals</h3>
                    <p className="mt-2 text-sm text-muted-foreground">Reviews, learner counts, and structured cards make the experience feel more credible.</p>
                  </div>
                  <div className="rounded-3xl bg-muted p-5">
                    <Sparkles className="h-6 w-6 text-primary" />
                    <h3 className="mt-4 font-semibold">Still aligned to LerniX goals</h3>
                    <p className="mt-2 text-sm text-muted-foreground">Semester progress, AI roadmap help, and placement prep are still core to the product.</p>
                  </div>
                  <div className="rounded-3xl bg-muted p-5">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    <h3 className="mt-4 font-semibold">Sharper visual consistency</h3>
                    <p className="mt-2 text-sm text-muted-foreground">Shared spacing, rounded surfaces, and cleaner section rhythm make the UI feel more finished.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="journey" className="py-16 lg:py-20">
          <div className="section-shell">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow">Featured learning</p>
                <h2 className="mt-2 font-headline text-3xl font-bold">Courses and tracks that feel closer to a real product catalog</h2>
              </div>
              <Link href="/signup" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                Browse all learning paths
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
              {FEATURED_COURSES.map((course) => (
                <Card key={course.id} className="overflow-hidden rounded-[28px] border border-border/70 bg-white shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl">
                  <div className="h-40 bg-[linear-gradient(135deg,#1c1d1f_0%,#432b73_100%)] p-5 text-white">
                    <div className="flex items-start justify-between gap-4">
                      <Badge className="rounded-full border-none bg-white/15 text-white hover:bg-white/15">{course.badge}</Badge>
                      <span className="text-sm font-semibold">{course.price}</span>
                    </div>
                    <p className="mt-8 text-sm text-white/70">{course.level}</p>
                  </div>
                  <CardContent className="space-y-3 p-5">
                    <div>
                      <h3 className="line-clamp-2 min-h-[56px] font-semibold">{course.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{course.instructor}</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-bold text-[#8b4309]">{course.rating}</span>
                      <Star className="h-4 w-4 fill-[#f69c08] text-[#f69c08]" />
                      <span className="text-muted-foreground">({course.reviews})</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{course.duration} • {course.learners} learners</p>
                    <p className="text-sm text-muted-foreground">{course.outcome}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border/70 bg-[#f6f7fb] py-16 lg:py-20">
          <div className="section-shell grid gap-6 lg:grid-cols-3">
            {STUDENT_STORIES.map((story) => (
              <div key={story.name} className="surface-panel p-6">
                <p className="text-base font-medium leading-7">"{story.quote}"</p>
                <div className="mt-6">
                  <p className="font-semibold">{story.name}</p>
                  <p className="text-sm text-muted-foreground">{story.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="py-16 lg:py-20">
          <div className="section-shell">
            <div className="overflow-hidden rounded-[32px] bg-[#1c1d1f] px-6 py-10 text-white sm:px-8 lg:px-12">
              <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <p className="eyebrow text-white/60">Ready to explore</p>
                  <h2 className="mt-3 max-w-2xl font-headline text-3xl font-bold">
                    Start with the polished landing experience, then move into the student dashboard flow.
                  </h2>
                  <p className="mt-4 max-w-2xl text-white/72">
                    The updated interface keeps the original Lernix idea but presents it in a way that feels more intentional, market-ready, and easier to navigate.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <Link href="/signup">
                    <Button size="lg" className="w-full rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary/90">
                      Create account
                    </Button>
                  </Link>
                  <Link href="/login">
                    <Button size="lg" variant="outline" className="w-full rounded-full border-white/25 bg-transparent px-6 text-white hover:bg-white/10">
                      Log in
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/70 bg-white py-10">
        <div className="section-shell flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-foreground">
            <GraduationCap className="h-5 w-5 text-primary" />
            <span className="font-headline text-base font-bold">LerniX</span>
          </div>
          <p>© {new Date().getFullYear()} LerniX. Clean course discovery, campus progress, and placement momentum.</p>
        </div>
      </footer>
    </div>
  );
}
