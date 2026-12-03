type UpdatesContent = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  status: {
    lastVerified: string;
    summary: string;
    currentPhase: {
      title: string;
      dateStarted: string;
    };
    nextMilestone: {
      title: string;
      plannedDate: string;
    };
  };
  timeline: Array<{
    type: string;
    title: string;
    date: string;
    note: string;
    links?: Array<{ label: string; url: string }>;
    image?: string;
    video?: string;
  }>;
};

// Edit this file to publish new updates.
// Recommended workflow:
// 1) Update `status.currentPhase` and `status.nextMilestone`.
// 2) Update `status.lastVerified` whenever details change.
// 3) Dates can be full dates (e.g. February 24, 2026) or month-year (e.g. Feb 2026).
export const updatesContent: UpdatesContent = {
  hero: {
    eyebrow: "Project Updates",
    title: "Project Updates",
    description:
      "A clear snapshot of where the project is now and what comes next.",
  },
  status: {
    lastVerified: "August 1, 2026",
    summary:
      "PALMYRA Siargao continues to move through responsible development, site work, implementation planning, community coordination, and partnership-building with local and technical stakeholders.",
    currentPhase: {
      title: "Site development and implementation planning",
      dateStarted: "February 2, 2026",
    },
    nextMilestone: {
      title: "Implementation planning and site development coordination",
      plannedDate: "August 2026",
    },
  },
  timeline: [
    {
      type: "Planning & Coordination",
      title: "Working closely with Del Carmen stakeholders",
      date: "September 8, 2025",
      note: "Work involved close coordination with the Del Carmen LGU, environmental and planning offices, barangay leadership, and DHSUD as the development process moved forward.",
      links: [
        {
          label: "View Facebook post",
          url: "https://www.facebook.com/share/p/1JrF1irvNE/",
        },
      ],
    },
    {
      type: "Permits & Community",
      title: "Permits, compliance, and community briefings",
      date: "October 14, 2025",
      note: "Coordination continued with the Del Carmen LGU, environmental officers, planning departments, and barangay leadership. Permits, ECC/PAMB, DHSUD coordination, community briefings, and local workforce partnerships were underway.",
      links: [
        {
          label: "View Facebook post",
          url: "https://www.facebook.com/share/p/19Gb7atqwv/",
        },
      ],
    },
    {
      type: "Partnership",
      title: "Legal partnership signed with Torreon & Partners",
      date: "January 19, 2026",
      note: "WELLBUILD Development Corporation and PALMYRA Siargao formalized a legal partnership with The Law Firm of Torreon & Partners, headed by Atty. Bobbet Torreon.",
      links: [
        {
          label: "View Facebook post",
          url: "https://www.facebook.com/share/p/166MErdkwu1/",
        },
      ],
    },
    {
      type: "Construction",
      title: "Groundbreaking ceremony",
      date: "February 2, 2026",
      note: "PALMYRA Siargao marked the beginning of its next development chapter with the groundbreaking ceremony.",
      links: [
        {
          label: "View Facebook post",
          url: "https://www.facebook.com/share/p/1BkuCNzK3q/",
        },
      ],
    },
    {
      type: "Site Development",
      title: "Land development continues after groundbreaking",
      date: "February 16, 2026",
      note: "The project team continued land development work following the groundbreaking ceremony.",
      links: [
        {
          label: "View Facebook post",
          url: "https://www.facebook.com/share/p/1BKKe8Ktw3/",
        },
      ],
    },
    {
      type: "Partnership",
      title: "Welcoming ACQ Solomonic Builders Development Corporation",
      date: "May 8, 2026",
      note: "PALMYRA Siargao welcomed ACQ Solomonic Builders Development Corporation as part of the project's growing implementation and delivery network.",
      links: [
        {
          label: "View Facebook post",
          url: "https://www.facebook.com/share/p/1EYj9zjzAn/",
        },
      ],
    },
    {
      type: "Site Development",
      title: "Site development update",
      date: "June 13, 2026",
      note: "A site development progress update was shared as work continued on the PALMYRA Siargao property.",
      links: [
        {
          label: "View Facebook post",
          url: "https://www.facebook.com/share/p/191B5rZrVH/",
        },
      ],
    },
    {
      type: "Site Inspection",
      title: "Site inspection",
      date: "June 15, 2026",
      note: "The team conducted a site inspection to review progress and coordinate the next stages of development.",
      links: [
        {
          label: "View video",
          url: "https://www.facebook.com/share/v/1BekcDksdZ/",
        },
        {
          label: "View Facebook post",
          url: "https://www.facebook.com/share/p/19CN8eWqu3/",
        },
      ],
    },
    {
      type: "Compliance & Planning",
      title: "1st SIPLAS PAMB EN BANC",
      date: "June 25, 2026",
      note: "The first SIPLAS PAMB EN BANC was held at the PAMO SIPLAS Office in Del Carmen, Surigao del Norte.",
      links: [
        {
          label: "View Facebook post",
          url: "https://www.facebook.com/share/p/19AtZVb2f5/",
        },
      ],
    },
    {
      type: "Launch Event",
      title: "Press conference ahead of the Grand Launching",
      date: "July 24, 2026",
      note: "PALMYRA Siargao held a press conference ahead of the Grand Launching & Investors' Night.",
      links: [
        {
          label: "Watch press conference",
          url: "https://www.facebook.com/share/v/19RcQDRuGY/",
        },
        {
          label: "BusinessMirror",
          url: "https://www.facebook.com/share/v/19LSChYUpJ/",
        },
        {
          label: "SMNI News Cebu-Visayas 1",
          url: "https://www.facebook.com/share/v/1bvafHP4VL/",
        },
        {
          label: "SMNI News Cebu-Visayas 2",
          url: "https://www.facebook.com/share/v/14cQpXMMpFh/",
        },
        {
          label: "PALMYRA Facebook page",
          url: "https://www.facebook.com/share/v/17QZiwjqbB/",
        },
        {
          label: "The Manila Times",
          url: "https://www.facebook.com/share/19HG4hM8bD/",
        },
      ],
    },
    {
      type: "Launch Event",
      title: "Grand Launching & Investors' Night",
      date: "July 24, 2026",
      note: "PALMYRA Siargao held its Grand Launching & Investors' Night, introducing the project and its vision to guests, partners, and prospective investors.",
      links: [
        {
          label: "Watch event SDE",
          url: "https://www.facebook.com/share/v/1HnhZwozwb/",
        },
      ],
    },
    {
      type: "Implementation Planning",
      title: "RBCATUBIG Architects and ACQ Builders finalize implementation plans",
      date: "August 1, 2026",
      note: "RBCATUBIG Architects and ACQ Builders continued coordination to finalize implementation plans for PALMYRA Siargao Resort & Residences.",
      links: [
        {
          label: "View Facebook post",
          url: "https://www.facebook.com/share/p/1DKuwnueZX/",
        },
      ],
    },
    {
      type: "Planning & Coordination",
      title: "Turning plans into progress",
      date: "August 2, 2026",
      note: "A look back at yesterday's coordination meeting as work continues on Palmyra Siargao Resort & Residences. Every discussion brings the project a step closer to reality. The journey continues. Stay tuned for more updates.",
      links: [
        {
          label: "View video",
          url: "https://www.facebook.com/share/r/19mU5e8rNa/",
        },
      ],
    },
    {
      type: "Partnership",
      title: "Official signing of brand endorser Elias J. Tv.",
      date: "August 4, 2026",
      note: "PALMYRA Siargao officially signed Elias J. Tv. as its brand endorser at The Law Firm of Torreon & Partners, together with trusted legal counsel Atty. Bobbet Torreon. The shared story of humble beginnings, faith, perseverance, and moving forward is part of what makes this partnership meaningful.",
      links: [
        {
          label: "Elias J. Tv.",
          url: "https://www.facebook.com/profile.php?id=100085142979839",
        },
        {
          label: "Torreon & Partners",
          url: "https://www.facebook.com/torreonlawph",
        },
        {
          label: "Atty. Bobbet Torreon",
          url: "https://www.facebook.com/attybobbettorreon",
        },
        {
          label: "View Facebook post",
          url: "https://www.facebook.com/share/p/1J1nPT8wt9/",
        },
      ],
    },
    {
      type: "Community & Government",
      title: "Courtesy call with Cong. Lalo Matugas",
      date: "September 5, 2026",
      note: "A meaningful courtesy call with Cong. Lalo Matugas. An opportunity to connect, exchange insights, and strengthen relationships as PALMYRA Siargao continues to move forward with its vision.",
      links: [
        {
          label: "View Facebook post",
          url: "https://www.facebook.com/share/p/1Ec9GZCiB7/",
        },
      ],
    },
    {
      type: "Site Inspection",
      title: "DENR Site Inspection & Compliance Assessment",
      date: "October 2, 2026",
      note: "DENR site inspection at Palmyra Siargao, focusing on environmental compliance, site assessment, and responsible development.",
      links: [
        {
          label: "View Facebook post",
          url: "https://www.facebook.com/share/p/18bBUPiUFQ/",
        },
      ],
    },
    {
      type: "Community",
      title: "Building Progress. Connecting Communities.",
      date: "October 8, 2026",
      note: "At Palmyra Siargao, progress goes beyond development. Through WELLBuild Development Corporation, we're proud to help turn Barangay Cancohoy's long-awaited Farm-to-Market Road into reality—creating better access and new opportunities for the local community. More than building roads, we're building connections and growing together.",
      links: [
        {
          label: "View Facebook post",
          url: "https://www.facebook.com/palmyrasiargao/posts/pfbid02ZfaqRSzcpmrLNukUw2fmGZWfSxVt6JhL2fURZicw2Lxgfbjh1UqmPmCAkBUaWj8il",
        },
      ],
    },
    {
      type: "Project Update",
      title: "Project update",
      date: "October 19, 2026",
      note: "Visited China to explore quality materials, modern building solutions, and innovative designs that will help bring our vision to life.",
      links: [
        {
          label: "Facebook post 1",
          url: "https://www.facebook.com/share/p/1ALeVmxuzY/",
        },
        {
          label: "Video",
          url: "https://www.facebook.com/share/r/1CvmQx9bWw/",
        },
        {
          label: "Facebook post 2",
          url: "https://www.facebook.com/share/p/1C4cst5hUR/",
        },
      ],
    },
    {
      type: "Site Development",
      title: "The vision is becoming more tangible",
      date: "November 3, 2026",
      note: "The site is steadily evolving, each phase of work bringing us closer to the PALMYRA SIARGAO we have imagined. We're taking you behind the scenes to see how far we've come. What was once a vision on paper is gradually finding its place in the landscape of Siargao.",
      links: [
        {
          label: "View Facebook post",
          url: "https://www.facebook.com/share/p/1KHvyW4wsK/",
        },
      ],
    },
  ],
};
