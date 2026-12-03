"use client";

import { useEffect, useRef } from "react";
import { Database, GitBranch, Network, ScanSearch, ShieldCheck } from "lucide-react";

const workSteps = [
  { number: "01", title: "Map the process", text: "Inputs, owners, handoffs and failure points.", icon: ScanSearch },
  { number: "02", title: "Structure the data", text: "Clean fields and one reliable source of truth.", icon: Database },
  { number: "03", title: "Encode the logic", text: "Rules, eligibility, branching and stop conditions.", icon: GitBranch },
  { number: "04", title: "Connect the system", text: "APIs, AI, dashboards and human approval.", icon: Network },
  { number: "05", title: "Test the journey", text: "Retries, duplicates, edge cases and visible status.", icon: ShieldCheck },
];

/* The settle animation is gated on data-play, set by an IntersectionObserver
   the first time the grid scrolls into view — so the steps settle while the
   visitor is actually looking at them, instead of finishing during page
   load. Cards are fully visible by default: if the observer never fires,
   JS fails, or reduced motion is preferred, no animation is applied and
   nothing is ever hidden. Same pattern as SystemMap (threshold 0.25 here
   because this grid is tall on phones; SystemMap's single row uses 0.55). */
export function HowWork() {
  const flowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const flow = flowRef.current;
    if (!flow || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      flow.dataset.play = "true";
      observer.disconnect();
    }, { threshold: 0.25 });
    observer.observe(flow);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="how-work-section" aria-labelledby="how-i-work">
      <div className="how-work-heading">
        <div><span className="eyebrow">Working method</span><h2 className="how-work-title" id="how-i-work" aria-label="How I work"><span aria-hidden="true">How</span><span aria-hidden="true">I</span><span aria-hidden="true">work</span></h2></div>
        <p>I turn the operating process into a visible, testable system—from first input to final handoff.</p>
      </div>
      <div ref={flowRef} className="work-flow" aria-label="Five-step system building process">
        {workSteps.map((step) => <article className="work-node" key={step.number}>
          <div className="work-node-top"><span>{step.number}</span><step.icon size={19} /></div>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </article>)}
      </div>
    </section>
  );
}
