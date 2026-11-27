"use client";

import { useState } from "react";

const jobs = [
  { id: "automation", title: "Automation Engineer", company: "Juniper Vale Labs", score: 94, match: "Strong overlap with webhook integrations, n8n orchestration, and workflow monitoring.", draft: "I’m interested in your Automation Engineer role. I build workflows with n8n and Python that connect operational systems and record the outcome of each run." },
  { id: "systems", title: "Business Systems Specialist", company: "Orchardlight Studio", score: 87, match: "Strong process automation fit. The role also asks for analytics and stakeholder reporting.", draft: "I’m interested in your Business Systems Specialist role. I build intake and follow-up workflows and use dashboards to make handoffs and exceptions visible." },
  { id: "operations", title: "AI Operations Analyst", company: "Cedarline Research", score: 76, match: "Relevant AI review and reporting work. Forecasting is a development area.", draft: "I’m interested in your AI Operations Analyst role. I’ve built human review steps into AI workflows and I’m interested in applying that experience to operations reporting." },
];

export function ReviewQueue() {
  const [selectedId, setSelectedId] = useState(jobs[0].id);
  const [approvedIds, setApprovedIds] = useState<string[]>([]);
  const [showPending, setShowPending] = useState(false);

  const visibleJobs = showPending ? jobs.filter((job) => !approvedIds.includes(job.id)) : jobs;
  const selected = visibleJobs.find((job) => job.id === selectedId) ?? visibleJobs[0];

  return (
    <>
      <dl className="job-stats">
        <div><dt>Sample matches</dt><dd>{jobs.length}</dd></div>
        <div><dt>Awaiting review</dt><dd>{jobs.length - approvedIds.length}</dd></div>
        <div><dt>Approved in demo</dt><dd aria-live="polite">{approvedIds.length}</dd></div>
      </dl>
      <div className="job-workspace">
        <section className="job-panel" aria-labelledby="job-queue-title">
          <div className="job-panel-heading">
            <h2 id="job-queue-title">Matches</h2>
            <label><input type="checkbox" checked={showPending} onChange={(event) => setShowPending(event.target.checked)} /> Pending only</label>
          </div>
          {visibleJobs.length ? (
            <ul className="job-matches">
              {visibleJobs.map((job) => (
                <li key={job.id}>
                  <button type="button" aria-pressed={selected?.id === job.id} onClick={() => setSelectedId(job.id)}>
                    <span><strong>{job.title}</strong><small>{job.company}</small></span>
                    <span className="job-score">{job.score}%<small>{approvedIds.includes(job.id) ? "Approved" : "Fit score"}</small></span>
                  </button>
                </li>
              ))}
            </ul>
          ) : <p className="job-empty">All sample drafts have been reviewed.</p>}
        </section>
        <section className="job-panel job-details" aria-label="Match and draft">
          {selected ? (
            <>
              <h2>{selected.title}</h2>
              <p>{selected.match}</p>
              <h3>Sample application draft</h3>
              <blockquote>{selected.draft}</blockquote>
              <button
                className="button button-primary"
                type="button"
                disabled={approvedIds.includes(selected.id)}
                onClick={() => setApprovedIds((current) => [...current, selected.id])}
              >
                {approvedIds.includes(selected.id) ? "Approved in demo" : "Approve sample draft"}
              </button>
            </>
          ) : <p>No pending draft to review.</p>}
        </section>
      </div>
    </>
  );
}
