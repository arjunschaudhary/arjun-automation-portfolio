"use client";

import { useEffect, useRef, useState } from "react";

import styles from "./review-queue.module.css";

const jobs = [
  { id: "automation", title: "Automation Engineer", company: "Juniper Vale Labs", fit: "Strong fit", match: "The role asks for webhook integrations, n8n workflows, and production monitoring. Those are all backed by projects in the portfolio.", draft: "I’m interested in your Automation Engineer role. I build workflows with n8n and Python that connect operational systems and record what happened on each run." },
  { id: "systems", title: "Business Systems Specialist", company: "Orchardlight Studio", fit: "Worth reviewing", match: "Intake, handoffs, and reporting are a good match. Check how much of the role is analytics before you decide.", draft: "I’m interested in your Business Systems Specialist role. I build intake and follow-up workflows and use dashboards to make handoffs and exceptions visible." },
  { id: "operations", title: "Senior Revenue Forecasting Analyst", company: "Cedarline Research", fit: "Not a fit", match: "The posting requires five years of sales forecasting and ownership of quarterly forecasts. The portfolio shows automation and reporting, but not that forecasting experience.", draft: null },
] as const;

type JobId = (typeof jobs)[number]["id"];
type Decision = "approved" | "skipped";

export function ReviewQueue() {
  const [selectedId, setSelectedId] = useState<JobId>(jobs[0].id);
  const [decisions, setDecisions] = useState<Partial<Record<JobId, Decision>>>({});
  const [drafts, setDrafts] = useState<Partial<Record<JobId, string>>>({});
  const [showPending, setShowPending] = useState(false);
  const [editor, setEditor] = useState<{ jobId: JobId; text: string } | null>(null);
  const [notice, setNotice] = useState("");

  const detailHeadingRef = useRef<HTMLHeadingElement>(null);
  const editButtonRef = useRef<HTMLButtonElement>(null);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const editorJobId = editor?.jobId;

  useEffect(() => {
    if (editorJobId) textAreaRef.current?.focus();
  }, [editorJobId]);

  const approvedCount = jobs.filter(({ id }) => decisions[id] === "approved").length;
  const skippedCount = jobs.filter(({ id }) => decisions[id] === "skipped").length;
  const visibleJobs = showPending ? jobs.filter(({ id }) => !decisions[id]) : jobs;
  const selected = visibleJobs.find(({ id }) => id === selectedId) ?? visibleJobs[0];
  const decision = selected ? decisions[selected.id] : undefined;
  const draft = selected ? drafts[selected.id] ?? selected.draft : null;
  const activeEditor = editor && editor.jobId === selected?.id ? editor : null;

  function recordDecision(jobId: JobId, nextDecision: Decision, title: string) {
    detailHeadingRef.current?.focus();
    setDecisions((current) => ({ ...current, [jobId]: nextDecision }));
    setNotice(nextDecision === "approved" ? `${title} approved in the demo. Nothing was sent.` : `${title} skipped.`);
  }

  function reopen(jobId: JobId, title: string) {
    detailHeadingRef.current?.focus();
    setDecisions((current) => ({ ...current, [jobId]: undefined }));
    setNotice(`${title} returned to review.`);
  }

  function reset() {
    setDecisions({});
    setDrafts({});
    setEditor(null);
    setSelectedId(jobs[0].id);
    setShowPending(false);
    setNotice("Demo reset. All sample matches are ready to review.");
  }

  function closeEditor(nextText?: string) {
    if (!activeEditor || !selected) return;
    if (nextText !== undefined) {
      if (!nextText.trim()) return;
      setDrafts((current) => ({ ...current, [selected.id]: nextText.trim() }));
      setNotice(`Draft edits saved for ${selected.title}. Nothing was sent.`);
    }
    setEditor(null);
    // The Edit draft button remains mounted while editing.
    editButtonRef.current?.focus();
  }

  return (
    <>
      <dl className={`job-stats ${styles.stats}`}>
        <div><dt>Sample matches</dt><dd>{jobs.length}</dd></div>
        <div><dt>Awaiting review</dt><dd>{jobs.length - approvedCount - skippedCount}</dd></div>
        <div><dt>Approved in demo</dt><dd>{approvedCount}</dd></div>
        <div><dt>Skipped</dt><dd>{skippedCount}</dd></div>
      </dl>
      <div className="job-workspace">
        <section className="job-panel" aria-labelledby="job-queue-title">
          <div className="job-panel-heading">
            <h2 id="job-queue-title">Matches</h2>
            <div className={styles.tools}>
              <label><input type="checkbox" checked={showPending} disabled={!!editor} onChange={(event) => setShowPending(event.target.checked)} /> Pending only</label>
              <button className={`button button-secondary ${styles.reset}`} type="button" onClick={reset}>Reset demo</button>
            </div>
          </div>
          {visibleJobs.length ? (
            <ul className="job-matches">
              {visibleJobs.map((job) => (
                <li key={job.id}>
                  <button type="button" aria-pressed={selected?.id === job.id} disabled={!!editor && selected?.id !== job.id} onClick={() => setSelectedId(job.id)}>
                    <span><strong>{job.title}</strong><small>{job.company}</small></span>
                    <span className={styles.fit}>{job.fit}{decisions[job.id] && <small>{decisions[job.id] === "approved" ? "Approved" : "Skipped"}</small>}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : <p className="job-empty">No pending matches. Turn off “Pending only” to revisit your decisions.</p>}
        </section>
        <section className="job-panel job-details" aria-labelledby="job-details-title">
          <h2 id="job-details-title" ref={detailHeadingRef} tabIndex={-1}>{selected?.title ?? "No match selected"}</h2>
          {selected ? (
            <>
              <p className={styles.match}>{selected.fit} · {selected.match}</p>
              {draft !== null ? (
                <>
                  <h3>Sample application draft</h3>
                  {activeEditor ? (
                    <form className={styles.editor} onSubmit={(event) => { event.preventDefault(); closeEditor(activeEditor.text); }}>
                      <label htmlFor="sample-draft-editor">Edit the sample draft</label>
                      <textarea id="sample-draft-editor" ref={textAreaRef} rows={5} maxLength={2000} required value={activeEditor.text} onChange={(event) => setEditor({ ...activeEditor, text: event.target.value })} />
                      <div className={styles.actions}>
                        <button className="button button-primary" type="submit" disabled={!activeEditor.text.trim()}>Save edits</button>
                        <button className="button button-secondary" type="button" onClick={() => closeEditor()}>Cancel edit</button>
                      </div>
                    </form>
                  ) : <blockquote className={styles.draft}>{draft}</blockquote>}
                </>
              ) : <p className={styles.noDraft}>No draft prepared for this match. On a real application, a required skill like this is a reason to stop and review.</p>}
              <div className={styles.actions}>
                {decision ? (
                  <button className="button button-secondary" type="button" onClick={() => reopen(selected.id, selected.title)}>Reopen match</button>
                ) : (
                  <>
                    {draft !== null && (
                      <>
                        <button className="button button-primary" type="button" disabled={!!activeEditor} onClick={() => recordDecision(selected.id, "approved", selected.title)}>Approve sample draft</button>
                        <button ref={editButtonRef} className="button button-secondary" type="button" aria-expanded={!!activeEditor} aria-disabled={!!activeEditor} onClick={() => { if (!activeEditor) setEditor({ jobId: selected.id, text: draft }); }}>Edit draft</button>
                      </>
                    )}
                    <button className="button button-secondary" type="button" disabled={!!activeEditor} onClick={() => recordDecision(selected.id, "skipped", selected.title)}>Skip match</button>
                  </>
                )}
              </div>
              <p className={styles.safety}><strong>Nothing is sent.</strong> Decisions and edits stay on this page and reset on reload.</p>
            </>
          ) : <p>There are no drafts awaiting review. Reopen a match or reset the demo to start over.</p>}
          <p className={styles.notice} role="status" aria-atomic="true">{notice}</p>
        </section>
      </div>
    </>
  );
}
