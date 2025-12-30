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
    desc: "Turn ideas into validated results with experiments, baselines, ablations, and clear metrics — ready for handover.",
    bullets: ["Baselines + evals", "Ablations & reports", "Reproducible pipelines"],
  },
  {
    icon: Bot,
    title: "LLM systems & agents",
    desc: "RAG, tool-using agents, and copilots integrated into your product and data stack — with safety and observability.",
    bullets: ["RAG + tool use", "Guardrails & redaction", "Online evaluation"],
  },
  {
    icon: Sparkles,
    title: "Computer vision & OCR",
    desc: "Detection, segmentation, tracking, and document vision workflows — optimized for accuracy and throughput.",
    bullets: ["CV models + QA", "HITL review loops", "Edge or cloud deploy"],
  },
  {
    icon: Cpu,
    title: "Production engineering & optimization",
    desc: "Ship and scale: model serving, latency/cost optimization, monitoring, and MLOps that your team can maintain.",
    bullets: ["Quantization & distillation", "Batching & caching", "SLAs + monitoring"],
  },
  {
    icon: ShieldCheck,
    title: "Security, privacy & responsible AI",
    desc: "Privacy-by-design, compliance-friendly architectures, and safety testing for real-world usage.",
    bullets: ["Threat modeling", "PII controls", "Red-team testing"],
  },
];

const process = [
  { title: "Discover", desc: "Define success metrics, constraints, and the quickest path to value." },
  { title: "Prototype", desc: "Ship a working demo with real data and evaluation harnesses." },
  { title: "Deploy", desc: "Harden for production: security, monitoring, CI/CD, and cost controls." },
  { title: "Iterate", desc: "Improve quality and UX using feedback loops and ongoing evaluation." },
];

const caseStudies = [
  {
    title: "Customer Support Copilot",
    metric: "−35% handle time",
    desc: "A retrieval-grounded assistant integrated into existing ticketing, with redaction + citations + evals.",
    tags: ["RAG", "Safety", "Observability"],
  },
  {
    title: "Invoice & KYC Extraction",
    metric: "2× throughput",
    desc: "Document workflow with human-in-the-loop validation and automated exception routing.",
    tags: ["Docs", "HITL", "QA"],
  },
  {
    title: "Optimized Inference Serving",
    metric: "−48% cost",
    desc: "Quantized models, batching, caching, and autoscaling for lower latency and spend.",
    tags: ["Optimization", "Serving", "MLOps"],
  },
];

const faqs = [
  {
    q: "Do you work with our existing stack?",
    a: "Yes — we integrate with your data sources, auth, and tooling. We can ship in your cloud/VPC or on-prem, and we support common ML and web stacks.",
  },
  {
    q: "How do you ensure quality for LLM features?",
    a: "We implement evaluation harnesses (gold sets + synthetic tests), measure quality over time, and add guardrails like policy checks, grounding, and safe tool use.",
  },
  {
    q: "What’s your typical delivery timeline?",
    a: "A prototype can often be delivered in 2–4 weeks, with production hardening following in iterative milestones depending on scope and compliance needs.",
  },
  {
    q: "Can you handle sensitive data?",
    a: "Yes — we design for privacy and security (PII controls, access boundaries, encryption, and audit logs). Deployment options include VPC/on-prem to match requirements.",
  },
];

function classNames(...xs: Array<string | undefined | null | false>) {
  return xs.filter(Boolean).join(" ");
}

function useActiveSection(sectionIds: string[]) {
  const [active, setActive] = useState(sectionIds?.[0] ?? "");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handler = () => {
      const y = window.scrollY + 120;
      let current = sectionIds?.[0] ?? "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = (el as HTMLElement).offsetTop;
        if (top <= y) current = id;
      }
      setActive(current);
    };

    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, [sectionIds]);

  return active;
}

function Anchor({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={classNames("text-sm text-muted-foreground hover:text-foreground transition-colors", className)}
    >
      {children}
    </a>
  );
}

export default function RegularAIWebsite() {
  const sectionIds = ["solutions", "process", "case-studies", "faqs", "contact"];
  const active = useActiveSection(sectionIds);

  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // Replace this with your API endpoint (e.g., /api/contact) or a service like Formspree.
    await new Promise((r) => setTimeout(r, 600));

    setStatus("sent");
    setForm({ name: "", email: "", company: "", message: "" });
    setTimeout(() => setStatus("idle"), 2400);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/40 via-background to-background" />
        <div className="absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full blur-3xl bg-muted/60" />
      </div>

      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b bg-background/75 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl border bg-muted/40 flex items-center justify-center">
              <Brain className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="font-semibold">{company.name}</div>
              <div className="text-xs text-muted-foreground">AI research & engineering delivery</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-5">
            {nav.map((n) => {
              const id = n.href.replace("#", "");
              const isActive = active === id;
              return (
                <a
                  key={n.href}
                  href={n.href}
                  className={classNames(
                    "text-sm transition-colors",
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {n.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="hidden sm:inline-flex"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Talk to us
            </Button>
            <Button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
              Get a quote
