import { useMemo, useState } from "react";
import { BookOpen, Compass, FileText, Globe, Leaf, Luggage, Plane, Search, SlidersHorizontal, Stamp, Ticket } from "lucide-react";
import SwipeCard from "../components/discover/SwipeCard";
import FilterBar from "../components/discover/FilterBar";
import Button from "../components/common/Button";
import { DISCOVERY_FOCUS as F } from "../data/discoverContent";
import { MEMBERS } from "../data/members";
import { DISCOVER } from "../data/discoverContent";
import { REQUESTER_LABELS } from "../data/requesterContent";
import "./discover.css";

const EMPTY_FILTERS = {
  ageMin: "",
  ageMax: "",
  sexe: "",
  domaine: "",
  etudes: "",
  avancement: "",
  typeRequerant: "",
};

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
  if (f.typeRequerant && REQUESTER_LABELS[m.typeRequerant] !== f.typeRequerant) {
    return false;
  }
  return true;
}

export default function Decouvrir() {
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState(EMPTY_FILTERS);
  const [applied, setApplied] = useState(EMPTY_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const activeFilterCount = Object.values(applied).filter(Boolean).length;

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
    setIndex(0);
    setFiltersOpen(false);
  };
  const reset = () => {
    setDraft(EMPTY_FILTERS);
    setApplied(EMPTY_FILTERS);
    setQuery("");
    setIndex(0);
  };

  return (
    <div className="discover discover--focus">
      <div className="discovery-scenery" aria-hidden="true">
        <span className="discovery-scenery__shape discovery-scenery__passport"><BookOpen /><Stamp /></span>
        <span className="discovery-scenery__shape discovery-scenery__document"><FileText /></span>
        <span className="discovery-scenery__shape discovery-scenery__plane"><Plane /></span>
        <span className="discovery-scenery__shape discovery-scenery__leaf"><Leaf /></span>
        <span className="discovery-scenery__bubble discovery-scenery__bubble--one" />
        <span className="discovery-scenery__bubble discovery-scenery__bubble--two" />
        <span className="discovery-scenery__bubble discovery-scenery__bubble--three" />
        <span className="discovery-scenery__diamond" />
        <span className="discovery-scenery__shape discovery-scenery__suitcase"><Luggage /></span>
        <span className="discovery-scenery__shape discovery-scenery__globe"><Globe /></span>
        <span className="discovery-scenery__shape discovery-scenery__ticket"><Ticket /></span>
        <span className="discovery-scenery__shape discovery-scenery__compass"><Compass /></span>
        {["one", "two"].map((variant) => (
          <span key={variant} className={`discovery-scenery__shape discovery-scenery__maple discovery-scenery__maple--${variant}`}>
            <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeLinejoin="round" focusable="false">
              <path d="M50 7 59 27 69 20 66 43 83 35 80 48 94 49 72 69 76 79 55 76 55 94 45 94 45 76 24 79 28 69 6 49 20 48 17 35 34 43 31 20 41 27Z" />
            </svg>
          </span>
        ))}
        <span className="discovery-scenery__bubble discovery-scenery__bubble--four" />
        <span className="discovery-scenery__bubble discovery-scenery__bubble--five" />
      </div>
      <header className="container discover__head">
        <h1 className="discover__title">{F.title}</h1>
        <p className="discover__lead">{F.subtitle}</p>
      </header>

      <div className="container discover__tools">
        <div id="discovery-search" className="discover__search">
          <Search size={17} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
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
          aria-controls="discovery-filters"
        >
          <SlidersHorizontal size={16} aria-hidden="true" />
          {DISCOVER.filtersTitle}
          {activeFilterCount > 0 && <span className="discover__filter-count">{activeFilterCount}</span>}
        </button>
      </div>

      <div id="discovery-filters" hidden={!filtersOpen} className={`container discover__filters ${filtersOpen ? "is-open" : ""}`}>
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
          {results.length > 0 ? F.counter(index + 1, results.length) : DISCOVER.results(0)}
        </p>

        {results.length > 0 ? (
          <>
            <div className="discovery-stage">
              <SwipeCard
                key={results[index].id}
                member={results[index]}
                last={index === results.length - 1}
                onAdvance={() => setIndex((i) => (i + 1) % results.length)}
              />
              <nav className="discovery-stage__nav" aria-label={F.navigation}>
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={index === 0}
                  onClick={() => setIndex((i) => i - 1)}
                >
                  {F.previous}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={index === results.length - 1}
                  onClick={() => setIndex((i) => i + 1)}
                >
                  {F.next}
                </Button>
              </nav>
            </div>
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
