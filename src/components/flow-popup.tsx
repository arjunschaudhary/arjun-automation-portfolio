"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, CheckCircle2, Pause, Play, RotateCcw, X } from "lucide-react";
import type { Project } from "@/data/portfolio";

/**
 * Animated flow popup — renders for projects with a `diagram`
 * (Case Intake to Handoff, CRM Enrichment Engine).
 *
 * The popup plays the project's own flow steps in order, then its
 * readiness branches, then the flow diagram image, except HR and
 * Solar, which show only the main sequence. Nothing is invented:
 * steps, branches and the image all come from the project's entry in
 * src/data/portfolio.ts.
 *
 * Uses the native <dialog> element, like the site's existing quick-view
 * dialog, so Esc and backdrop click close it. With reduced motion, the
 * whole flow is shown at once instead of stepping through it.
 */
export function FlowPopup({ project }: { project: Project }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const autoOpenedRef = useRef(false);
  const stepsOnly =
    project.slug === "hr-lifecycle-recruitment-operations" ||
    project.slug === "solar-epc-operations-command-center";
  const shouldAutoOpen = project.slug !== "crm-enrichment-engine";
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [stage, setStage] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const branches = stepsOnly ? undefined : project.branches;
  const diagram = stepsOnly ? undefined : project.diagram;

  const branchStage = project.flow.length;
  const diagramStage = branchStage + (branches ? 1 : 0);
  const totalStages = diagramStage + (diagram ? 1 : 0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open ]);

  useEffect(() => {
    if (!open || !playing) return;
    if (stage >= totalStages) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStage((s) => s + 1), 800);
    return () => window.clearTimeout(timer);
  }, [open, playing, stage, totalStages]);

  const startPlayback = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(reduced);
    setStage(reduced ? totalStages : stepsOnly ? 1 : 0);
    setPlaying(!reduced);
  };

  const handleOpen = () => {
    autoOpenedRef.current = true;
    setOpen(true);
    startPlayback();
  };

  const handleReplay = () => {
    startPlayback();
  };

  // Open on case-study entry, except CRM which remains opt-in.
  useEffect(() => {
    if (!shouldAutoOpen || autoOpenedRef.current) return;
    const timer = window.setTimeout(() => {
      if (!autoOpenedRef.current) handleOpen();
    }, 350);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const progress =
    stepsOnly && stage >= totalStages && !playing
      ? `${totalStages} stages complete`
      : stage === 0
      ? "Ready to play"
      : stage <= branchStage
      ? `Step ${Math.min(stage, project.flow.length)} of ${project.flow.length}`
      : stage <= diagramStage
        ? "Branching paths"
        : "Flow diagram";

  return (
    <>
      <button type="button" className="button button-secondary flow-popup-button" onClick={handleOpen}>
        <Play size={16} /> View animated flow
      </button>
      <dialog
        ref={dialogRef}
        className={`quick-view-dialog flow-popup-dialog${stepsOnly ? " flow-popup-steps-only" : ""}`}
        aria-label={`${project.title} — animated flow`}
        onClose={() => {
          setOpen(false);
          setPlaying(false);
        }}
        onClick={(event) => {
          // Clicking/tapping outside the panel (on the backdrop) closes
          // the popup. Checking against the panel, not the dialog, so it
          // works no matter how the dialog is sized.
          if (panelRef.current && !panelRef.current.contains(event.target as Node)) setOpen(false);
        }}
      >
        <div ref={panelRef} className="quick-view-panel flow-popup-panel">
          <button type="button" className="dialog-close" aria-label="Close animated flow" onClick={() => setOpen(false)}>
            <X size={18} />
          </button>
          <span className="eyebrow">Animated flow</span>
          <h2>{project.slug === "hr-lifecycle-recruitment-operations" ? "HR Lifecycle" : project.title}</h2>
          <p>{project.summary}</p>

          <div className="flow-popup-steps" aria-live="polite">
            {project.flow.map((step, index) => {
              const revealed = stage > index;
              const complete = stepsOnly && stage >= totalStages && !playing;
              const isActive = stage === index + 1 && !complete;
              const isDone = stage > index + 1 || complete;
              return (
                <div key={step}>
                  <div
                    className={`flow-popup-step${isActive ? " is-active" : ""}${isDone ? " is-done" : ""}${!revealed ? " is-upcoming" : ""}`}
                  >
                    <span className="flow-popup-number">{isDone ? <CheckCircle2 size={18} /> : String(index + 1).padStart(2, "0")}</span>
                    <strong>{step}</strong>
                  </div>
                  {index < project.flow.length - 1 && (
                    <div className={`flow-popup-connector${stage > index + 1 ? " is-lit" : ""}`} aria-hidden="true">
                      <ArrowDown size={16} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {branches && stage > branchStage && (
            <div className="flow-popup-branches">
              <div className="branch-divider"><span>Branching paths</span></div>
              <div className="branch-grid">
                {branches.map((branch) => (
                  <div className="branch" key={branch.label}>
                    <strong>{branch.label}</strong>
                    {branch.steps.map((step, index) => (
                      <span key={step}>
                        {step}
                        {index < branch.steps.length - 1 && <i>→</i>}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {diagram && stage > diagramStage && (
            <figure className={`flow-popup-diagram${project.diagramMobile ? " has-mobile-diagram" : ""}`}>
              <Image className="flow-diagram-desktop" src={diagram.src} alt={diagram.alt} width={1672} height={941} />
              {project.diagramMobile && (
                <Image className="flow-diagram-mobile" src={project.diagramMobile.src} alt={project.diagramMobile.alt} width={800} height={1600} />
              )}
            </figure>
          )}

          <div className="flow-popup-controls">
            {stepsOnly ? !reducedMotion && (
              <button type="button" className="button button-secondary" onClick={() => stage >= totalStages ? handleReplay() : setPlaying((p) => !p)}>
                {playing ? <><Pause size={16} /> Pause</> : stage >= totalStages ? <><RotateCcw size={16} /> Replay</> : <><Play size={16} /> Resume</>}
              </button>
            ) : <>
              <button type="button" className="button button-primary" onClick={() => setPlaying((p) => !p)} disabled={stage >= totalStages && !playing}>
                {playing ? <><Pause size={16} /> Pause</> : <><Play size={16} /> Play</>}
              </button>
              <button type="button" className="button button-secondary" onClick={handleReplay}>
                <RotateCcw size={16} /> Replay
              </button>
            </>}
            <span className="flow-popup-progress">{progress}</span>
          </div>
        </div>
      </dialog>
    </>
  );
}
