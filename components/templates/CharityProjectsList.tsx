import { DeltaBadge } from "@/components/report/DeltaBadge";
import type { CharityDeltas } from "@/lib/delta";
import { formatAmount } from "@/lib/format";
import { CHARITY_COLUMN_SPLIT, CHARITY_PROJECT_LOGOS } from "@/lib/templates/charityShared";
import type { CharityProject } from "@/types/report";

interface ListGeometry {
  top: number;
  left: number;
  right: number;
  columnGap: number;
  rowGap: number;
  logoHeight: number;
  logoMaxWidth: number;
  amountFontSize: number;
  unitFontSize: number;
  descFontSize: number;
  descLineHeight: number;
  descMaxWidth: number;
}

interface CharityProjectsListProps {
  projects: CharityProject[];
  geometry: ListGeometry;
  deltas?: CharityDeltas;
}

function ProjectItem({ project, g, delta }: { project: CharityProject; g: ListGeometry; delta: number | null }) {
  const logo = CHARITY_PROJECT_LOGOS[project.name];
  return (
    <div>
      {logo && (
        // eslint-disable-next-line @next/next/no-img-element -- rendered by Puppeteer, not the Next.js image pipeline
        <img src={logo} alt={project.name} style={{ height: g.logoHeight, maxWidth: g.logoMaxWidth, objectFit: "contain", objectPosition: "left" }} />
      )}
      <div className="relative flex w-fit items-baseline" style={{ gap: 6, marginTop: 6 }}>
        <span className="font-heading font-black leading-none text-black" style={{ fontSize: g.amountFontSize }}>
          {formatAmount(project.amount)}
        </span>
        <span className="font-sans text-black" style={{ fontSize: g.unitFontSize }}>
          {project.unit}
        </span>
        <DeltaBadge delta={delta} size={g.amountFontSize * 0.95} />
      </div>
      <p
        className="font-sans text-black"
        style={{ fontSize: g.descFontSize, lineHeight: g.descLineHeight, maxWidth: g.descMaxWidth, marginTop: 2 }}
      >
        {project.description}
      </p>
    </div>
  );
}

/** Two uneven columns (5 + 4, per the reference) rather than a uniform grid — see lib/templates/charityShared.ts. */
export function CharityProjectsList({ projects, geometry: g, deltas }: CharityProjectsListProps) {
  const left = projects.slice(0, CHARITY_COLUMN_SPLIT);
  const right = projects.slice(CHARITY_COLUMN_SPLIT);

  return (
    <div className="absolute flex" style={{ top: g.top, left: g.left, right: g.right, gap: g.columnGap }}>
      <div className="flex flex-1 flex-col" style={{ gap: g.rowGap }}>
        {left.map((p) => (
          <ProjectItem key={p.name} project={p} g={g} delta={deltas?.projects?.[p.name] ?? null} />
        ))}
      </div>
      <div className="flex flex-1 flex-col" style={{ gap: g.rowGap }}>
        {right.map((p) => (
          <ProjectItem key={p.name} project={p} g={g} delta={deltas?.projects?.[p.name] ?? null} />
        ))}
      </div>
    </div>
  );
}
