import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import MemberCard from "../components/discover/MemberCard";
import FilterBar from "../components/discover/FilterBar";
import Button from "../components/common/Button";
import Reveal from "../components/common/Reveal";
import { MEMBERS } from "../data/members";
import { DISCOVER } from "../data/discoverContent";
import "./discover.css";

const EMPTY_FILTERS = {
  ageMin: "",
  ageMax: "",
  sexe: "",
  domaine: "",
  etudes: "",
  avancement: "",
};

const PAGE_SIZE = 9;

function matches(m, q, f) {
  if (q) {
    const hay = `${m.ville} ${m.paysResidence}`.toLowerCase();
    if (!hay.includes(q)) return false;
  }
  if (f.ageMin && m.age < Number(f.ageMin)) return false;
  if (f.ageMax && m.age > Number(f.ageMax)) return false;
  if (f.sexe && m.sexe !== f.sexe) return false;
  if (f.domaine && m.domaineProfessionnel !== f.domaine) return false;
  if (f.etudes && m.niveauEtudes !== f.etudes) return false;
  if (f.avancement && m.avancement !== f.avancement) return false;
  return true;
}

export default function Decouvrir() {
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState(EMPTY_FILTERS);
  const [applied, setApplied] = useState(EMPTY_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const domains = useMemo(
    () =>
      [...new Set(MEMBERS.map((m) => m.domaineProfessionnel))].sort((a, b) =>
        a.localeCompare(b, "fr"),
      ),
    [],
  );

  const results = useMemo(
    () => MEMBERS.filter((m) => matches(m, query.trim().toLowerCase(), applied)),
    [query, applied],
  );

  const apply = () => {
    setApplied(draft);
    setLimit(PAGE_SIZE);
    setFiltersOpen(false);
  };
  const reset = () => {
    setDraft(EMPTY_FILTERS);
    setApplied(EMPTY_FILTERS);
    setQuery("");
    setLimit(PAGE_SIZE);
  };

  return (
    <div className="discover">
      <header className="container discover__head">
        <Reveal as="p" className="eyebrow">
          {DISCOVER.eyebrow}
        </Reveal>
        <Reveal as="h1" className="discover__title" delay={0.08}>
          {DISCOVER.title} <em>{DISCOVER.accent}</em>
        </Reveal>
        <Reveal as="p" className="discover__lead" delay={0.16}>
          {DISCOVER.lead}
        </Reveal>
      </header>

      <div className="container discover__tools">
        <div className="discover__search">
          <Search size={17} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(PAGE_SIZE);
            }}
            placeholder={DISCOVER.searchPlaceholder}
            aria-label={DISCOVER.searchPlaceholder}
          />
        </div>

        <button
          type="button"
          className="discover__filter-toggle"
          onClick={() => setFiltersOpen((v) => !v)}
          aria-expanded={filtersOpen}
        >
          <SlidersHorizontal size={16} aria-hidden="true" />
          {DISCOVER.filtersToggle}
        </button>
      </div>

      <div className={`container discover__filters ${filtersOpen ? "is-open" : ""}`}>
        <FilterBar
          draft={draft}
          onChange={setDraft}
          onApply={apply}
          onReset={reset}
          domains={domains}
        />
      </div>

      <div className="container">
        <p className="discover__count" role="status">
          {DISCOVER.results(results.length)}
        </p>

        {results.length > 0 ? (
          <>
            <div className="member-grid">
              {results.slice(0, limit).map((m) => (
                <MemberCard key={m.id} member={m} />
              ))}
            </div>
            {results.length > limit && (
              <div className="discover__more">
                <Button
                  variant="secondary"
                  onClick={() => setLimit((l) => l + PAGE_SIZE)}
                >
                  {DISCOVER.more}
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="discover__empty">
            <p>Aucun profil ne correspond à ces critères.</p>
            <Button variant="secondary" onClick={reset}>
              {DISCOVER.reset}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
