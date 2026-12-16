import { Filter, Search } from "lucide-react";
import { useState } from "react";

const PageFilters = () => {
  const [search, setSearch] = useState("");
  const [showLocationFilter, setShowLocationFilter] = useState(false);
  const [location, setLocation] = useState("All locations");

  return (
    <div className="flex flex-wrap items-center justify-end gap-3">
      <div className="flex w-full flex-wrap gap-2 sm:w-auto">
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-line bg-surface px-2.5 sm:w-52 sm:flex-none">
          <Search aria-hidden="true" className="size-3.5 shrink-0 text-muted" />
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
  );
};

export default PageFilters;
