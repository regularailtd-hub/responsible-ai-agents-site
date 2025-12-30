"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  ShieldCheck,
  Sparkles,
  LineChart,
  Bot,
  Cpu,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

/* =======================
   Company configuration
======================= */

const company = {
  name: "Regular AI Pvt Ltd",
  tagline: "Help startups and enterprises finish their AI research & engineering — faster.",
  description:
    "Regular AI Pvt Ltd partners with startups and large organisations to deliver end-to-end AI work — from research validation to production engineering. We build with LLMs, computer vision, and NLP, focusing on measurable outcomes, reliable evaluation, and secure deployment.",
  email: "hello@regularai.com",
  phone: "+44 0000 000000",
  location: "London, UK",
  social: {
    github: "https://github.com/regularailtd-hub",
    linkedin: "https://www.linkedin.com/",
  },
};

/* =======================
   Page data
======================= */

const nav = [
  { label: "Solutions", href: "#solutions" },
  { label: "How we work", href: "#process" },
  { label: "Case studies", href: "#case-studies" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#contact" },
];

const solutions = [
  {
    icon: LineChart,
    title: "AI research acceleration",
    desc: "Turn ideas into validated results with experiments, baselines, ablations, and clear metrics.",
    bullets: ["Baselines + evals", "Ablations & reports", "Reproducible pipelines"],
  },
  {
    icon: Bot,
    title: "LLM systems & agents",
    desc: "RAG, tool-using agents, and copilots integrated into your product stack.",
    bullets: ["RAG + tools", "Guardrails", "Evaluation harness"],
  },
  {
    icon: Sparkles,
    title: "Computer vision & OCR",
    desc: "Detection, segmentation, tracking, and document intelligence pipelines.",
    bullets: ["Detection + segmentation", "HITL review", "Edge or cloud deploy"],
  },
  {
    icon: Cpu,
    title: "Production engineering",
    desc: "Serving, monitoring, and optimizing AI systems at scale.",
    bullets: ["Latency & cost", "MLOps", "SLAs"],
  },
  {
    icon: ShieldCheck,
    title: "Responsible AI & security",
    desc: "Privacy-by-design and compliance-friendly AI architectures.",
    bullets: ["PII controls", "Threat modeling", "Red-team testing"],
  },
];

const process = [
  { title: "Discover", desc: "Define goals, metrics, and constraints." },
  { title: "Prototype", desc: "Build a working system with real data." },
  { title: "Deploy", desc: "Harden for production with monitoring and security." },
  { title: "Iterate", desc: "Continuously improve quality and performance." },
];

const caseStudies = [
  {
    title: "Customer Support Copilot",
    metric: "−35% handle time",
    desc: "RAG-based assistant integrated into support workflows.",
    tags: ["LLMs", "RAG", "Safety"],
  },
  {
    title: "Invoice & KYC Extraction",
    metric: "2× throughput",
    desc: "OCR + NLP pipeline with human-in-the-loop review.",
    tags: ["OCR", "NLP", "HITL"],
  },
  {
    title: "Optimized Model Serving",
    metric: "−48% cost",
    desc: "Quantized models with efficient inference serving.",
    tags: ["Optimization", "MLOps"],
  },
];

const faqs = [
  {
    q: "Do you work with our existing stack?",
    a: "Yes. We integrate with your data sources, infrastructure, and tooling.",
  },
  {
    q: "How fast can you deliver?",
    a: "Prototypes typically take 2–4 weeks depending on scope.",
  },
  {
    q: "Can you handle sensitive data?",
    a: "Yes. We design privacy-first, secure deployments including VPC/on-prem.",
  },
];

/* =======================
   Helpers
======================= */

function classNames(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(" ");
}

function useActiveSection(sectionIds: string[]) {
  const [active, setActive] = useState(sectionIds[0]);

  useEffect(() => {
    const handler = () => {
      const y = window.scrollY + 120;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", handler);
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, [sectionIds]);

  return active;
}

/* =======================
   Main page
======================= */

export default function RegularAIWebsite() {
  const sectionIds = ["solutions", "process", "case-studies", "faqs", "contact"];
  const active = useActiveSection(sectionIds);

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Brain className="h-6 w-6" />
            <span className="font-semibold">{company.name}</span>
          </div>
          <nav className="hidden md:flex gap-5">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={classNames(
                  "text-sm",
                  active === n.href.slice(1)
                    ? "text-zinc-900"
                    : "text-zinc-600 hover:text-zinc-900"
                )}
              >
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-12">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-semibold max-w-3xl"
        >
          {company.tagline}
        </motion.h1>
        <p className="mt-4 max-w-2xl text-zinc-600">{company.description}</p>
        <div className="mt-6 flex gap-3">
          <Button>Get a quote</Button>
          <Button variant="outline">See case studies</Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t mt-20">
        <div className="mx-auto max-w-6xl px-4 py-10 flex justify-between items-center flex-wrap gap-4">
          <div className="text-sm text-zinc-600">
            © {new Date().getFullYear()} {company.name}
          </div>
          <div className="flex gap-4">
            <a href={company.social.github}><Github className="h-4 w-4" /></a>
            <a href={company.social.linkedin}><Linkedin className="h-4 w-4" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
