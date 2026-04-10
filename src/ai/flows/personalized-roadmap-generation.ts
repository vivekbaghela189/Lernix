'use server';

/**
 * @fileOverview Personalized roadmap generation flow for students.
 *
 * - generatePersonalizedRoadmap - A function that generates a personalized roadmap for a student.
 * - PersonalizedRoadmapInput - The input type for the generatePersonalizedRoadmap function.
 * - PersonalizedRoadmapOutput - The return type for the generatePersonalizedRoadmap function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PersonalizedRoadmapInputSchema = z.object({
  department: z.string().describe('The department of the student.'),
  branch: z.string().describe('The branch of the student.'),
  semester: z.number().describe('The semester number for which the roadmap is needed.'),
  desiredCompany: z.string().describe('The desired company for placement.'),
});

export type PersonalizedRoadmapInput = z.infer<typeof PersonalizedRoadmapInputSchema>;

const PersonalizedRoadmapOutputSchema = z.object({
  roadmap: z
    .string()
    .describe('A personalized roadmap for the student, including subjects to focus on, important topics, and suggested resources.'),
});

export type PersonalizedRoadmapOutput = z.infer<typeof PersonalizedRoadmapOutputSchema>;

export async function generatePersonalizedRoadmap(input: PersonalizedRoadmapInput): Promise<PersonalizedRoadmapOutput> {
  try {
    return await personalizedRoadmapFlow(input);
  } catch {
    return {
      roadmap: buildFallbackRoadmap(input),
    };
  }
}

const prompt = ai.definePrompt({
  name: 'personalizedRoadmapPrompt',
  input: { schema: PersonalizedRoadmapInputSchema },
  output: { schema: PersonalizedRoadmapOutputSchema },
  prompt: `You are an expert career counselor for college students. You will generate a personalized roadmap for a student based on their department, branch, semester, and desired company.

Department: {{{department}}}
Branch: {{{branch}}}
Semester: {{{semester}}}
Desired Company: {{{desiredCompany}}}

Roadmap:`,
});

const personalizedRoadmapFlow = ai.defineFlow(
  {
    name: 'personalizedRoadmapFlow',
    inputSchema: PersonalizedRoadmapInputSchema,
    outputSchema: PersonalizedRoadmapOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

function buildFallbackRoadmap(input: PersonalizedRoadmapInput) {
  const nextSemester = Math.min(input.semester + 1, 8);

  return [
    `Target Company: ${input.desiredCompany}`,
    `Branch: ${input.branch}`,
    '',
    '1. Core academic focus',
    `Strengthen the highest-weight subjects in Semester ${input.semester}, especially DSA, DBMS, OS, and aptitude fundamentals where relevant to ${input.desiredCompany}.`,
    '',
    '2. Weekly execution plan',
    '- Study 5 days each week with 2 concept blocks and 1 revision block.',
    '- Solve 3 coding or analytical problems after every major topic.',
    '- Reserve 1 day for mock tests, PYQ review, and weak-topic fixes.',
    '',
    '3. Skill-building milestones',
    `By Semester ${input.semester}: complete subject mastery notes, one resume-ready project, and a clean GitHub profile.`,
    `By Semester ${nextSemester}: add interview prep, aptitude rounds, and communication practice for ${input.desiredCompany}.`,
    '',
    '4. Resource strategy',
    '- Start with semester notes and PYQs.',
    '- Use 1 trusted video course per hard subject.',
    '- Track mistakes in a revision sheet and revisit them weekly.',
    '',
    '5. Placement readiness checklist',
    '- Resume updated with measurable project outcomes.',
    '- Two mock interviews completed.',
    '- Shortlist of target roles, alumni contacts, and practice questions ready.',
  ].join('\n');
}
