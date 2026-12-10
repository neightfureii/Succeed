import { useMemo, useState } from "react";
import { Building2, Clock3, Filter, MapPin, Plus, Search } from "lucide-react";

type ProjectStatus = "On track" | "At risk" | "Completed";
type ProjectFilter = "Active" | "At risk" | "Completed";

interface Project {
  name: string;
  city: string;
  phase: string;
  completion: number;
  status: ProjectStatus;
  nextMilestone: string;
  dueDate: string;
}

const projects: Project[] = [
  {
    name: "Palm Grove Residence",
    city: "Chennai",
    phase: "Structural work",
    completion: 68,
    status: "On track",
    nextMilestone: "Second-floor slab",
    dueDate: "14 Dec",
  },
  {
    name: "Riverbend Villas",
    city: "Coimbatore",
    phase: "Foundation",
    completion: 42,
    status: "At risk",
    nextMilestone: "Footing inspection",
    dueDate: "12 Dec",
  },
  {
    name: "Eastline Commercial",
    city: "Chennai",
    phase: "Site preparation",
    completion: 24,
    status: "On track",
    nextMilestone: "Site grading",
    dueDate: "16 Dec",
  },
  {
    name: "Courtyard Annex",
    city: "Chengalpattu",
    phase: "Finishing",
    completion: 87,
    status: "On track",
    nextMilestone: "Interior walkthrough",
    dueDate: "17 Dec",
  },
];

const projectFilters: ProjectFilter[] = ["Active", "At risk", "Completed"];

export default function ProjectsPage() {
  const [selectedFilter, setSelectedFilter] = useState<ProjectFilter>("Active");
  const [search, setSearch] = useState("");
  const [showLocationFilter, setShowLocationFilter] = useState(false);
  const [location, setLocation] = useState("All locations");

  const visibleProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesStatus =
        selectedFilter === "Active"
          ? project.status !== "Completed"
          : project.status === selectedFilter;
      const matchesLocation =
        location === "All locations" || project.city === location;
      const matchesSearch =
        !query ||
        `${project.name} ${project.city} ${project.phase}`
          .toLowerCase()
          .includes(query);

      return matchesStatus && matchesLocation && matchesSearch;
    });
  }, [location, search, selectedFilter]);

  return (
    <section className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted">
            Site management
          </p>
          <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">Projects</h1>
          <p className="mt-1 text-sm text-muted">
            Track progress, milestones, and risks across sites.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg bg-main-hover px-3 py-2 text-xs font-semibold text-ink transition hover:brightness-95"
        >
          <Plus aria-hidden="true" className="size-3.5" />
          New project
        </button>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-1.5"
          aria-label="Project status"
        >
          {projectFilters.map((filter) => {
            const count =
              filter === "Active"
                ? projects.filter((project) => project.status !== "Completed")
                    .length
                : filter === "At risk"
                  ? projects.filter((project) => project.status === "At risk")
                      .length
                  : undefined;

            return (
              <button
                key={filter}
                type="button"
                aria-pressed={selectedFilter === filter}
                onClick={() => setSelectedFilter(filter)}
                className={`rounded-full px-2.5 py-1 text-[0.65rem] font-semibold transition ${
                  selectedFilter === filter
                    ? "bg-main-bg text-white"
                    : "bg-surface text-ink hover:bg-surface-2"
                }`}
              >
                {filter}
                {count !== undefined && ` ${count}`}
              </button>
            );
          })}
        </div>

        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <label className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-line bg-surface px-2.5 sm:w-52 sm:flex-none">
            <Search
              aria-hidden="true"
              className="size-3.5 shrink-0 text-muted"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects"
              aria-label="Search projects"
              className="min-w-0 border-0 bg-transparent px-0 py-2 text-xs shadow-none focus:border-0 focus:ring-0"
            />
          </label>
          <div className="relative">
            <button
              type="button"
              aria-expanded={showLocationFilter}
              onClick={() => setShowLocationFilter((open) => !open)}
              className="inline-flex h-full items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-semibold text-ink hover:bg-surface-2"
            >
              <Filter aria-hidden="true" className="size-3.5" />
              Filters
            </button>
            {showLocationFilter && (
              <label className="absolute right-0 top-full z-10 mt-2 grid min-w-44 gap-1.5 rounded-xl border border-line bg-surface p-3 text-xs font-medium shadow-card">
                Location
                <select
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  className="rounded-lg px-2 py-1.5 text-xs"
                >
                  <option>All locations</option>
                  <option>Chennai</option>
                  <option>Coimbatore</option>
                  <option>Chengalpattu</option>
                </select>
              </label>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold">
          {selectedFilter === "Active"
            ? "Active projects"
            : `${selectedFilter} projects`}
        </h2>
        <span className="text-xs text-muted">
          {visibleProjects.length}{" "}
          {visibleProjects.length === 1 ? "site" : "sites"}
        </span>
      </div>

      {visibleProjects.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {visibleProjects.map((project) => (
            <article
              key={project.name}
              className="rounded-xl border border-line bg-surface p-4 sm:min-h-40 sm:p-4.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#E7ECD9] text-main-bg">
                    <Building2 aria-hidden="true" className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold">
                      {project.name}
                    </h3>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[0.68rem] text-muted">
                      <MapPin aria-hidden="true" className="size-3" />
                      <span>{project.city}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.phase}</span>
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2 py-1 text-[0.6rem] font-semibold ${
                    project.status === "At risk"
                      ? "bg-[#F9E8C6] text-[#744923]"
                      : project.status === "Completed"
                        ? "bg-[#E7ECD9] text-main-bg"
                        : "bg-[#E7ECD9] text-main-bg"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <div className="mt-2.5 flex items-center justify-between text-[0.62rem] text-muted">
                <span>Completion</span>
                <span className="font-semibold tabular-nums text-ink">
                  {project.completion}%
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={`${project.name} completion`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={project.completion}
                className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#E7ECD9]"
              >
                <div
                  className={`h-full rounded-full ${
                    project.status === "At risk"
                      ? "bg-[#B7754B]"
                      : "bg-[#66886F]"
                  }`}
                  style={{ width: `${project.completion}%` }}
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-3 border-t border-line pt-2.5">
                <p className="flex min-w-0 items-center gap-1.5 text-[0.66rem] font-medium">
                  <Clock3
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-muted"
                  />
                  <span className="truncate">
                    Next: {project.nextMilestone}
                  </span>
                </p>
                <span className="shrink-0 text-[0.62rem] text-muted">
                  {project.dueDate}
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-line bg-surface px-5 py-10 text-center">
          <p className="text-sm font-semibold">No projects found</p>
          <p className="mt-1 text-xs text-muted">
            Try changing your search or filters.
          </p>
        </div>
      )}
    </section>
  );
}
