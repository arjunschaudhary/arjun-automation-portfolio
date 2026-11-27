import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ReviewQueue } from "./review-queue";

export const metadata: Metadata = {
  title: "Job Outreach Demo",
  description: "Review fictional job matches and approve a sample application draft.",
};

export default function JobOutreachDemoPage() {
  return (
    <main className="job-demo">
      <div className="shell">
        <Link className="back-link" href="/projects/personal-ai-job-outreach"><ArrowLeft size={15} /> Personal AI Job Outreach</Link>
        <h1>Job outreach review queue</h1>
        <p className="job-demo-intro">Review fictional job matches and approve a sample draft. This demo runs in your browser and sends no applications.</p>
        <ReviewQueue />
      </div>
    </main>
  );
}
