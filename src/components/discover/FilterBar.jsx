import { RotateCcw, SlidersHorizontal } from "lucide-react";
import Button from "../common/Button";
import SelectField from "../form/SelectField";
import TextField from "../form/TextField";
import {
  CANADA_PROGRESS,
  SEXES,
  STUDY_LEVELS,
} from "../../data/onboardingContent";
import { REQUESTER_LABELS } from "../../data/requesterContent";
import { DISCOVER } from "../../data/discoverContent";

const TYPE_OPTIONS = Object.values(REQUESTER_LABELS);

export default function FilterBar({
  draft,
  onChange,
  onApply,
  onReset,
  domains,
}) {
  const set = (name) => (e) => onChange({ ...draft, [name]: e.target.value });

  return (
    <div className="filters">
      <p className="filters__title">
        <SlidersHorizontal size={15} aria-hidden="true" />
        {DISCOVER.filtersTitle}
      </p>

      <div className="filters__grid">
        <div className="filters__pair">
          <TextField
            id="ageMin"
            type="number"
            label={DISCOVER.fields.ageMin}
            inputProps={{ min: 18, max: 99 }}
            value={draft.ageMin}
            onChange={set("ageMin")}
            placeholder="18"
          />
          <TextField
            id="ageMax"
            type="number"
            label={DISCOVER.fields.ageMax}
            inputProps={{ min: 18, max: 99 }}
            value={draft.ageMax}
            onChange={set("ageMax")}
            placeholder="99"
          />
        </div>
        <SelectField
          id="fSexe"
          label={DISCOVER.fields.sexe}
          value={draft.sexe}
          onChange={set("sexe")}
          options={SEXES}
          emptyOption="Tous"
        />
        <SelectField
          id="fDomaine"
          label={DISCOVER.fields.domaine}
          value={draft.domaine}
          onChange={set("domaine")}
          options={domains}
          emptyOption="Tous"
        />
        <SelectField
          id="fEtudes"
          label={DISCOVER.fields.etudes}
          value={draft.etudes}
          onChange={set("etudes")}
          options={STUDY_LEVELS}
          emptyOption="Tous niveaux"
        />
        <SelectField
          id="fType"
          label={DISCOVER.fields.typeRequerant}
          value={draft.typeRequerant}
          onChange={set("typeRequerant")}
          options={TYPE_OPTIONS}
          emptyOption="Tous"
        />
        <SelectField
          id="fAvancement"
          label={DISCOVER.fields.avancement}
          value={draft.avancement}
          onChange={set("avancement")}
          options={CANADA_PROGRESS}
          emptyOption="Tous"
        />
      </div>

      <div className="filters__actions">
        <Button size="sm" onClick={onApply}>
          {DISCOVER.apply}
        </Button>
        <Button variant="ghost" size="sm" onClick={onReset}>
          <RotateCcw size={14} aria-hidden="true" />
          {DISCOVER.reset}
        </Button>
      </div>
    </div>
  );
}
