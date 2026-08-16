import { Position } from "@/types/resume";

// Replace this with your real, full, unabridged work history.
// Copy each role from LinkedIn (or your LinkedIn data export) and
// list every bullet you have, tagged so the Bullet Bank page can
// filter by skill/theme later.

export const experience: Position[] = [
  {
    id: "sample-role-2",
    company: "Sample Company",
    title: "Senior Software Engineer",
    startDate: "2023-01",
    endDate: null,
    location: "Remote",
    bullets: [
      {
        id: "b1",
        text: "Led redesign of the checkout service, cutting p99 latency by 40%",
        tags: ["backend", "performance", "leadership"],
      },
      {
        id: "b2",
        text: "Mentored two junior engineers through their first production launches",
        tags: ["mentorship", "leadership"],
      },
    ],
  },
  {
    id: "sample-role-1",
    company: "Earlier Company",
    title: "Software Engineer",
    startDate: "2020-06",
    endDate: "2022-12",
    location: "New York, NY",
    bullets: [
      {
        id: "b3",
        text: "Built internal analytics dashboard used by 30+ team members weekly",
        tags: ["frontend", "data"],
      },
      {
        id: "b4",
        text: "Migrated legacy service from a monolith to microservices, reducing deploy time by 60%",
        tags: ["backend", "infra", "performance"],
      },
    ],
  },
];
