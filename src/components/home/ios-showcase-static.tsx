import Image from "next/image";
import { AppStoreBadge } from "@/components/projects/app-store-badge";
import { projectItems, type ProjectItem } from "@/lib/projects-data";

export type IosShowcaseProject = {
  slug: string;
  title: string;
  status: string;
  summary: string;
  points: readonly string[];
  screen: string;
  appStoreUrl?: string;
};

function pickProject(slug: string): ProjectItem {
  const project = projectItems.find((item) => item.slug === slug);

  if (!project) {
    throw new Error(`iOS showcase: project "${slug}" is missing from projectItems`);
  }

  return project;
}

// Order and screens for the scroll showcase. Adding an entry here is all a new app needs:
// the scroll length, rotation and copy timing are derived from the number of entries.
// PulseCue's screen is a Simulator capture from the app's own App Store screenshot script
// (DEBUG fixture route `runner-active`); Tsurimeguri's is the device screen cropped out of its live
// App Store listing image (`1-gauge`), so it shows the published version rather than unreleased work.
const showcaseEntries = [
  { slug: "mannerpath", screen: "/images/projects/mannerpath/iphone-nearby.png" },
  { slug: "pulsecue-ios", screen: "/images/projects/pulsecue/runner-active.png" },
  { slug: "tsurimeguri", screen: "/images/projects/tsurimeguri/store-1-gauge-screen.jpg" },
] as const;

export const iosShowcaseProjects: readonly IosShowcaseProject[] = showcaseEntries.map(({ slug, screen }) => {
  const project = pickProject(slug);

  return {
    slug: project.slug,
    title: project.title,
    status: project.status,
    summary: project.summary,
    points: project.highlightPoints,
    screen,
    appStoreUrl: project.appStore?.url,
  };
});

const releasedTitles = iosShowcaseProjects
  .filter((project) => project.appStoreUrl)
  .map((project) => project.title);

export function IosShowcaseIntro({ id }: { id: string }) {
  return (
    <div className="layout-header space-y-3">
      <p className="ui-eyebrow text-muted-foreground">iOS開発</p>
      <h2 id={id} className="ui-section-title layout-title-section text-foreground">
        主軸にしているiOSアプリ
      </h2>
      {releasedTitles.length > 0 ? (
        // The pinned mobile stage has no room for this line; each card still shows its status and badge.
        <p className="ui-copy hidden max-w-[34rem] md:block">
          {releasedTitles.join("と")}はApp Storeで公開中です。そのほかは公開に向けて準備しています。
        </p>
      ) : null}
    </div>
  );
}

export function IosShowcaseCopy({ project }: { project: IosShowcaseProject }) {
  return (
    <div className="space-y-3">
      <p className="text-[11px] font-semibold tracking-[0.08em] text-muted-foreground">
        {project.status}
      </p>
      <p className="text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-tight tracking-[-0.02em] text-foreground">
        {project.title}
      </p>
      <p className="ui-copy max-w-[30rem]">{project.summary}</p>
      {/* Short phones cannot fit the chips and the App Store badge in the pinned stage; the badge wins. */}
      <ul className="hidden flex-wrap gap-1.5 pt-1 md:flex [@media(min-height:720px)]:flex">
        {project.points.map((point) => (
          <li
            key={point}
            className="rounded-pill border border-line/70 bg-white/70 px-2.5 py-0.5 text-[11px] font-medium text-foreground/70"
          >
            {point}
          </li>
        ))}
      </ul>
      {project.appStoreUrl ? (
        <AppStoreBadge appName={project.title} url={project.appStoreUrl} size="sm" className="mt-1" />
      ) : null}
    </div>
  );
}

// Defaults match the animated phone's width (--phone-w): about 11rem on phones, 16-17.5rem from md up.
export function IosShowcaseScreen({
  project,
  sizes = "(min-width: 1024px) 17.5rem, (min-width: 768px) 16rem, 11rem",
}: {
  project: IosShowcaseProject;
  sizes?: string;
}) {
  return <Image src={project.screen} alt="" fill sizes={sizes} className="object-cover object-top" />;
}

// Used while the animated version loads, when motion is reduced, and as the no-JS output.
export function IosShowcaseStatic() {
  return (
    <section aria-labelledby="ios-showcase-static" className="py-10 md:py-16">
      <IosShowcaseIntro id="ios-showcase-static" />
      <div className="mt-8 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {iosShowcaseProjects.map((project) => (
          <div key={project.slug} className="flex items-center gap-5">
            <div className="relative aspect-[640/1390] w-28 shrink-0 overflow-hidden rounded-[1.4rem] border-[5px] border-neutral-900 bg-neutral-900 shadow-[0_16px_32px_rgba(0,0,0,0.14)] md:w-32">
              <IosShowcaseScreen project={project} sizes="(min-width: 768px) 8rem, 7rem" />
            </div>
            <IosShowcaseCopy project={project} />
          </div>
        ))}
      </div>
    </section>
  );
}
