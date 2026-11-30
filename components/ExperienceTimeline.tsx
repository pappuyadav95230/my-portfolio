"use client";
import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

export interface ExperienceItem {
  title: string;
  company: string;
  companyUrl?: string;
  period: string;
  type: string;
  points: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    title: "Full Stack Engineer",
    company: "Nanorabbit Technology",
    companyUrl: "https://nanorabbit.in/",
    period: "Nov 2026 – Present",
    type: "Full-Time",
    points: [
      "Building a 3D book e-commerce platform with interactive product presentation, custom authentication (Supabase), and online purchasing.",
      "Developed a luxury e-commerce platform with custom authentication, Razorpay payments, and automated Delhivery shipping logistics APIs.",
      "Developed a maritime intelligence platform with live vessel tracking, route planning, and fleet management using Mapbox GL, real-time AIS data, and PostgreSQL.",
      "Building a stock trading platform for exploring stocks, buying and selling shares, and managing trades.",
      "Building a news publishing platform with category-wise news, editorial dashboards, content workflows, and ad management.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Oceaniek Technology",
    period: "Apr 2026 – Oct 2026",
    type: "Full-Time",
    points: [
      "Developed an OTT streaming platform with adaptive video transcoding, subscription-based authentication, and scalable content catalog on AWS (S3, EC2).",
      "Built a booking platform for a meditation and healing software product, with structured data management for users, sessions, and bookings.",
      "Contributed to backend services, third-party API integrations, and production infrastructure.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Alphanumeric Ideas Pvt. Ltd.",
    period: "Jan 2024 – Mar 2026",
    type: "Full-Time",
    points: [
      "Built a GAQL-based video campaign analytics dashboard (Google Ads API, React.js, FastAPI); shipped 8 production releases (Next.js + FastAPI), improving task success rate by 60%.",
      "Developed an AI-powered video automation platform handling 100+ daily requests with multi-channel ad workflows and integrated local Ollama LLM inference.",
      "Architected a Packers & Movers platform managing 350+ daily leads pan-India with Gemini AI automating page generation — cutting infrastructure costs by 80% and accelerating deployments by 70%.",
      "Built a Shopify Admin API automation layer (collections, product metadata, metafield filters) and a Google Ads intelligence tool using GAQL and LLM inference to optimise live campaigns.",
      "Managed Google Ads campaigns and built SEO, Google review, and campaign automation workflows.",
    ],
  },
  {
    title: "Web Developer Intern",
    company: "Alphanumeric Ideas Pvt. Ltd.",
    period: "Sep 2023 – Jan 2024",
    type: "Internship",
    points: [
      "Built React.js applications integrated with Google Apps Script for automated data collection pipelines.",
      "Developed an EV booking platform with Next.js featuring real-time booking state and Firebase authentication.",
      "Set up Firebase deployments with continuous integration and hosting configurations.",
    ],
  },
  {
    title: "Python Developer Intern",
    company: "Softwizz Pvt. Ltd.",
    period: "Jul 2022 – Aug 2022",
    type: "Internship",
    points: [
      "Developed a Library Management System using Python Tkinter and MySQL with structured database schema design.",
    ],
  },
];

const EDUCATION_MILESTONE: ExperienceItem = {
  title: "B.Tech in Computer Science & Engineering",
  company: "Shaheed Bhagat Singh State Technical Campus (CGPA: 7.84)",
  period: "July 2020 – May 2024",
  type: "Education",
  points: [
    "Strong computer science fundamentals across Data Structures, Algorithms, DBMS, Operating Systems, and Distributed Systems Architecture.",
  ],
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

interface ExperienceTimelineProps {
  eyebrow?: string;
  description?: string;
  includeEducation?: boolean;
  standalone?: boolean;
}

export const ExperienceTimeline = ({
  eyebrow = "Experience · Work History",
  description = "Python, Generative AI, and Full Stack Engineer with 3+ years of experience building SaaS platforms, e-commerce systems, OTT streaming platforms, and LLM-integrated automation pipelines. Proficient in Python, FastAPI, React.js, Next.js, PostgreSQL, GCP, and AWS.",
  includeEducation = false,
  standalone = false,
}: ExperienceTimelineProps) => {
  const items = includeEducation
    ? [...EXPERIENCES, EDUCATION_MILESTONE]
    : EXPERIENCES;

  const content = (
    <>
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-12 sm:mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div>
          <div className="mb-3">
            <span className="text-[13px] sm:text-[14px] font-bold text-emerald-400 uppercase tracking-[0.2em]">
              {eyebrow}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.1] text-white">
            Work <span className="text-emerald-400">Experience</span>
          </h2>
        </div>
        {description && (
          <p className="text-[16px] sm:text-[17px] text-gray-200 max-w-lg leading-relaxed font-normal">
            {description}
          </p>
        )}
      </motion.div>

      {/* Timeline Cards */}
      <div className="relative sm:pl-8">
        {/* Vertical timeline line */}
        <div className="absolute left-[10px] top-2 bottom-6 w-[2px] rounded-full bg-gradient-to-b from-emerald-400 via-emerald-500/30 to-transparent hidden sm:block" />

        <div className="space-y-6">
          {items.map((exp, i) => (
            <motion.div
              key={`${exp.title}-${i}`}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="group relative"
            >
              {/* Timeline Node Dot */}
              <div className="absolute left-[-21px] top-[26px] hidden sm:flex items-center">
                <div className="w-[11px] h-[11px] rounded-full bg-[#0a0a0a] border-2 border-emerald-400 group-hover:bg-emerald-400 group-hover:shadow-[0_0_10px_rgba(52,211,153,0.6)] transition-all duration-300 shrink-0 z-10" />
                <div className="w-[21px] h-px bg-emerald-500/30 group-hover:bg-emerald-400/60 transition-colors duration-300" />
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#0f0f0f] border border-white/[0.08] hover:border-emerald-500/40 hover:bg-[#121212] transition-all duration-300 shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {exp.title}
                    </h3>
                    {exp.companyUrl ? (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[15px] sm:text-[16px] text-emerald-400 font-semibold mt-0.5 hover:underline"
                      >
                        <span>{exp.company}</span>
                        <FiArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <p className="text-[15px] sm:text-[16px] text-emerald-400 font-semibold mt-0.5">
                        {exp.company}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <span className="px-3 py-1 text-[11px] font-bold text-gray-200 bg-white/[0.06] border border-white/[0.1] rounded-md uppercase tracking-wider">
                      {exp.type}
                    </span>
                    <span className="text-[13px] sm:text-[14px] text-gray-300 font-medium">
                      {exp.period}
                    </span>
                  </div>
                </div>

                <div className="w-12 h-px bg-emerald-500/30 mb-5 group-hover:w-20 group-hover:bg-emerald-400 transition-all duration-500" />

                <ul className="space-y-3">
                  {exp.points.map((pt, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-3 text-[15px] sm:text-[16px] text-gray-200 leading-relaxed font-normal"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );

  if (standalone) {
    return <div className="mb-24 sm:mb-32">{content}</div>;
  }

  return (
    <section
      id="experience"
      className="bg-[#0a0a0a] py-16 sm:py-24 lg:py-32 border-t border-white/[0.04] relative overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-14">
        {content}
      </div>
    </section>
  );
};
