import { Position } from "@/types/resume";

// Replace this with your real, full, unabridged work history.
// Copy each role from LinkedIn (or your LinkedIn data export) and
// list every bullet you have, tagged so the Bullet Bank page can
// filter by skill/theme later.

export const experience: Position[] = [
  {
    id: "sample-role-2",
    company: "Anatomy IT",
    title: "Software Engineering Intern",
    startDate: "2019-12",
    endDate: "2020-01",
    location: "Teaneck, New Jersey, United States",
    locationType: "On-Site",
    employmentType: "Internship",
    skills: [],
    bullets: [
      {
        id: "b6",
        text: "Led redesign of the checkout service, cutting p99 latency by 40%",
        tags: ["backend", "performance", "leadership"],
      },
      {
        id: "b5",
        text: "Mentored two junior engineers through their first production launches",
        tags: ["mentorship", "leadership"],
      },
    ],
  },
  {
    id: "sample-role-1",
    company: "O&S Engineers & Architects",
    title: "Structural Engineering Intern",
    startDate: "2018-09",
    endDate: "2019-05",
    location: "Hackensack, New Jersey, United States",
    locationType: "On-Site",
    employmentType: "Internship",
    skills: ["AutoCAD Architecture", "Quantity Take-offs", "Structural Analysis", "Condition Surveys", "Engineering Drawings"],
    bullets: [
      {
        id: "b4",
        text: "Designed top-view drawings of clients' structures using AutoCAD Architecture and Google Maps",
        tags: ["AutoCAD", "frontend", "data"],
      },
      {
        id: "b3",
        text: "Visited client sites to assist with conducting structural analysis tests, performing condition assessments, taking physical measurements, sketching site layouts, and construction administration",
        tags: ["structural analysis testing", "condition assessments", "site layout mapping", "construction administration", "backend", "infra", "performance"],
      },
      {
        id: "b2",
        text: "Assisted with quantity take-offs, cost estimates, field report write-ups, and various office tasks such as printing, scanning, copying, and organizing/archiving documents and engineering drawings",
        tags: ["quantity take-offs", "cost estimates", "field reports", "backend", "infra", "performance"],
      },
      {
        id: "b1",
        text: "Reviewed and approved (stamped) engineering drawings alongside senior engineers and architects",
        tags: ["backend", "infra", "performance"],
      },
    ],
  },
];
