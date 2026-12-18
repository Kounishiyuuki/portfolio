"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  IosShowcaseCopy,
  IosShowcaseIntro,
  IosShowcaseScreen,
  IosShowcaseStatic,
  iosShowcaseProjects,
  type IosShowcaseProject,
} from "@/components/home/ios-showcase-static";

// Every timeline below is derived from the project count, so a new showcase entry needs no new numbers.
// Each project owns an equal slice of the scroll; the phone turns its back to the viewer at every
// slice boundary, which is where the screen swaps and the copy crossfades.
export function buildShowcaseTimeline(count: number) {
  const slice = 1 / count;
  const boundaries = Array.from({ length: count - 1 }, (_, index) => (index + 1) * slice);
  const turn: { at: number; degrees: number }[] = [{ at: 0, degrees: -28 }];

  for (let index = 0; index < count; index += 1) {
    const base = 360 * index;
    // A slow drift while a project is readable, so the phone never looks frozen.
    turn.push({ at: (index + 0.3) * slice, degrees: base - 6 });
    turn.push({ at: (index + 0.7) * slice, degrees: base + 6 });
    if (index < count - 1) {
      turn.push({ at: (index + 1) * slice, degrees: base + 180 });
    }
  }
  turn.push({ at: 1, degrees: 360 * (count - 1) + 14 });

  return {
    boundaries,
    turnStops: turn.map((point) => point.at),
    turnDegrees: turn.map((point) => point.degrees),
    // Copy windows overlap around each boundary so the text crossfades instead of leaving a gap.
    copyLead: 0.16 * slice,
    copyTrail: 0.06 * slice,
    screenSwap: 0.01 * slice,
  };
}

type ShowcaseTimeline = ReturnType<typeof buildShowcaseTimeline>;

// Smallest viewport height (px) at which the pinned stage was verified to fit without clipping.
const minAnimatedHeight = 640;

export function IosShowcaseScroll() {
  const prefersReducedMotion = useReducedMotion();

  // The pinned stage needs the phone, the copy and the App Store badge on one screen. Short screens
  // (landscape phones, small phones) get the static layout, so the badge is never pushed off-screen.
  const isTooShort = useMediaQuery(`(max-height: ${minAnimatedHeight - 1}px)`);

  if (prefersReducedMotion || isTooShort || iosShowcaseProjects.length < 2) {
    return <IosShowcaseStatic />;
  }

  return <AnimatedShowcase projects={iosShowcaseProjects} />;
}

function AnimatedShowcase({ projects }: { projects: readonly IosShowcaseProject[] }) {
  const isCompact = useMediaQuery("(max-width: 767px)");
  const sectionRef = useRef<HTMLElement>(null);
  const timeline = buildShowcaseTimeline(projects.length);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  // A spring on the raw progress keeps wheel steps smooth and rewinds naturally on scroll up.
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.35 });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="ios-showcase-title"
      // The pinned stage stays one screen tall; each project adds its own stretch of scroll.
      style={{ "--showcase-count": projects.length } as CSSProperties}
      className="relative h-[calc(100svh+var(--showcase-count)*48svh)] md:h-[calc(100vh+var(--showcase-count)*68vh)]"
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center gap-6 pb-6 pt-[5.5rem] md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:items-center md:gap-10 md:py-0">
        <div className="space-y-6 md:space-y-10">
          <IosShowcaseIntro id="ios-showcase-title" />
          <div className="relative min-h-[12.5rem] md:min-h-[15.5rem]">
            {projects.map((project, index) => (
              <ShowcaseStep
                key={project.slug}
                progress={progress}
                index={index}
                timeline={timeline}
                onFocusProject={() => scrollToProject(sectionRef.current, index, projects.length)}
              >
                <IosShowcaseCopy project={project} />
              </ShowcaseStep>
            ))}
          </div>
        </div>

        <div className="order-first flex justify-center md:order-none" aria-hidden="true">
          <PhoneModel progress={progress} compact={isCompact} projects={projects} timeline={timeline} />
        </div>
      </div>
    </section>
  );
}

// Keyframes for one item that fades in after the boundary before it and out at the boundary after it.
function stepKeyframes(index: number, timeline: ShowcaseTimeline, lead: number, trail: number) {
  const input: number[] = [];
  const visible: number[] = [];
  const before = timeline.boundaries[index - 1];
  const after = timeline.boundaries[index];

  if (before !== undefined) {
    input.push(before - trail, before + lead);
    visible.push(0, 1);
  }
  if (after !== undefined) {
    input.push(after - lead, after + trail);
    visible.push(1, 0);
  }
  if (input.length === 0) {
    return { input: [0, 1], visible: [1, 1] };
  }

  return { input, visible };
}

// Brings a project's slice of the scroll into view, so a link reached with the keyboard is visible.
function scrollToProject(section: HTMLElement | null, index: number, count: number) {
  if (!section) {
    return;
  }

  const travel = section.offsetHeight - window.innerHeight;
  const sectionTop = section.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: sectionTop + travel * ((index + 0.5) / count) });
}

function ShowcaseStep({
  progress,
  index,
  timeline,
  onFocusProject,
  children,
}: {
  progress: MotionValue<number>;
  index: number;
  timeline: ShowcaseTimeline;
  onFocusProject: () => void;
  children: ReactNode;
}) {
  const { input, visible } = stepKeyframes(index, timeline, timeline.copyLead, timeline.copyTrail);
  const opacity = useTransform(progress, input, visible);
  // Incoming copy rises into place and outgoing copy lifts away, in both scroll directions.
  const offsets = visible.map((value, point) => (value === 1 ? 0 : point === 0 ? 12 : -12));
  const y = useTransform(progress, input, offsets);
  // Faded copy stays focusable (Tab scrolls its project into view) but must not catch clicks
  // meant for the visible copy stacked on the same spot.
  const pointerEvents = useTransform(opacity, (value) => (value < 0.05 ? "none" : "auto"));
  // Blurring the fading copy keeps the brief overlap from reading as doubled text.
  const blur = useTransform(opacity, [0, 1], [6, 0]);
  const filter = useMotionTemplate`blur(${blur}px)`;

  return (
    <motion.div className="absolute inset-x-0 top-0" style={{ opacity, y, pointerEvents, filter }} onFocus={onFocusProject}>
      {children}
    </motion.div>
  );
}

function PhoneScreen({
  progress,
  index,
  timeline,
  project,
}: {
  progress: MotionValue<number>;
  index: number;
  timeline: ShowcaseTimeline;
  project: IosShowcaseProject;
}) {
  // The swap happens while the back of the phone faces the viewer, so it is never seen.
  const { input, visible } = stepKeyframes(index, timeline, timeline.screenSwap, timeline.screenSwap);
  const opacity = useTransform(progress, input, visible);

  return (
    <motion.div className="absolute inset-0 overflow-hidden rounded-[11%/5%]" style={{ opacity }}>
      <IosShowcaseScreen project={project} />
    </motion.div>
  );
}

function PhoneModel({
  progress,
  compact,
  projects,
  timeline,
}: {
  progress: MotionValue<number>;
  compact: boolean;
  projects: readonly IosShowcaseProject[];
  timeline: ShowcaseTimeline;
}) {
  const motionScale = compact ? 0.55 : 1;
  const rotateY = useTransform(progress, timeline.turnStops, timeline.turnDegrees);
  const rotateX = useTransform(progress, [0, 1], [12 * motionScale, -6 * motionScale]);
  const rotateZ = useTransform(progress, [0, 0.5, 1], [-4 * motionScale, 0, 3 * motionScale]);
  const y = useTransform(progress, [0, 1], [70 * motionScale, -50 * motionScale]);
  const x = useTransform(progress, [0, 0.5, 1], [-24 * motionScale, 0, 24 * motionScale]);
  const scale = useTransform(progress, [0, 0.5, 1], [0.88, 1, 0.94]);
  const shadowSpread = useTransform(progress, [0, 0.5, 1], [0.18, 0.1, 0.16]);
  const shadow = useMotionTemplate`0 40px 80px rgba(0,0,0,${shadowSpread})`;

  return (
    <div className="[perspective:1600px]">
      <motion.div
        className="relative aspect-[640/1390] w-[var(--phone-w)] [--phone-depth:11px] [--phone-w:min(40vw,11rem,18svh)] [@media(max-height:700px)]:[--phone-w:min(40vw,11rem,15svh)] [transform-style:preserve-3d] md:[--phone-w:16rem] lg:[--phone-w:17.5rem] [will-change:transform]"
        style={{ rotateX, rotateY, rotateZ, x, y, scale }}
      >
        {/* Front: bezel + real screen captures */}
        <motion.div
          className="absolute inset-0 overflow-hidden rounded-[13%/6%] border-[6px] border-neutral-900 bg-neutral-900 [backface-visibility:hidden] [transform:translateZ(calc(var(--phone-depth)/2))]"
          style={{ boxShadow: shadow }}
        >
          {projects.map((project, index) => (
            <PhoneScreen key={project.slug} progress={progress} index={index} timeline={timeline} project={project} />
          ))}
          <div className="absolute left-1/2 top-[1.6%] h-[3.2%] w-[30%] -translate-x-1/2 rounded-full bg-neutral-950" />
        </motion.div>

        {/* Back */}
        <div className="absolute inset-0 rounded-[13%/6%] bg-[linear-gradient(150deg,#e9e9ec,#c9c9ce)] [backface-visibility:hidden] [transform:rotateY(180deg)_translateZ(calc(var(--phone-depth)/2))]">
          <div className="absolute left-[8%] top-[4%] grid aspect-square w-[36%] grid-cols-2 content-start gap-[8%] rounded-[22%] bg-[#d6d6da] p-[7%] shadow-[inset_0_1px_2px_rgba(0,0,0,0.12)]">
            <span className="aspect-square rounded-full bg-neutral-800" />
            <span className="aspect-square rounded-full bg-neutral-800" />
            <span className="aspect-square rounded-full bg-neutral-800" />
          </div>
        </div>

        {/* Edges give the body visible thickness while it turns */}
        <div className="absolute inset-y-[5%] left-1/2 w-[var(--phone-depth)] -translate-x-1/2 bg-[#b9b9bf] [transform:rotateY(90deg)_translateZ(calc(var(--phone-w)/2))]" />
        <div className="absolute inset-y-[5%] left-1/2 w-[var(--phone-depth)] -translate-x-1/2 bg-[#b9b9bf] [transform:rotateY(-90deg)_translateZ(calc(var(--phone-w)/2))]" />
      </motion.div>
    </div>
  );
}

function useMediaQuery(query: string) {
  // This module only renders on the client, so the first render can already use the real answer.
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener("change", update);
    return () => list.removeEventListener("change", update);
  }, [query]);

  return matches;
}
