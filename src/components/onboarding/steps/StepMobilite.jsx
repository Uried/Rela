import { Globe2 } from "lucide-react";
import ChipGroup from "../../form/ChipGroup";
import FormNotice from "../../form/FormNotice";
import RepeatableGroup from "../RepeatableGroup";
import SelectField from "../../form/SelectField";
import TextAreaField from "../../form/TextAreaField";
import {
  CONSENTS,
  COUNTRIES,
  LANGUAGES,
  LANGUAGE_LEVELS,
  MOBILITY_PROGRESS,
  MOBILITY_TYPES,
} from "../../../data/onboardingContent";
import "../onboarding.css";

const LANGUAGE_FIELDS = [
  {
    name: "langue",
    label: "Langue",
    type: "select",
    required: true,
    options: LANGUAGES,
  },
  {
    name: "niveau",
    label: "Niveau de maîtrise",
    type: "select",
    required: true,
    options: LANGUAGE_LEVELS,
  },
];

export default function StepMobilite({ data, update, touch, errors, touched }) {
  return (
    <div className="ob-form">
      <RepeatableGroup
        legend="Langues parlées"
        hint="au moins une"
        entries={data.langues}
        onChange={(v) => update("langues", v)}
        fields={LANGUAGE_FIELDS}
        addLabel="Ajouter une langue"
        minEntries={1}
        error={errors.langues}
        touched={touched.langues}
      />

      <p className="ob-subhead">
        <Globe2 size={15} aria-hidden="true" />
        Projet de mobilité
      </p>

      <ChipGroup
        id="destinations"
        label="Pays de destination envisagés"
        optional
        options={COUNTRIES}
        value={data.destinations}
        onChange={(v) => update("destinations", v)}
      />

      <div className="ob-row">
        <SelectField
          id="mobiliteType"
          label="Type de projet"
          required
          value={data.mobiliteType}
          onChange={(e) => update("mobiliteType", e.target.value)}
          onBlur={() => touch("mobiliteType")}
          error={errors.mobiliteType}
          touched={touched.mobiliteType}
          options={MOBILITY_TYPES}
        />
        <SelectField
          id="mobiliteProgress"
          label="État d'avancement"
          required
          value={data.mobiliteProgress}
          onChange={(e) => update("mobiliteProgress", e.target.value)}
          onBlur={() => touch("mobiliteProgress")}
          error={errors.mobiliteProgress}
          touched={touched.mobiliteProgress}
          options={MOBILITY_PROGRESS}
        />
      </div>

      <TextAreaField
        id="mobiliteDescription"
        label="Précisions sur votre projet"
        optional
        value={data.mobiliteDescription}
        onChange={(e) => update("mobiliteDescription", e.target.value)}
        hint="Calendrier envisagé, contraintes, questions ouvertes…"
        rows={3}
      />

      <FormNotice variant="info" title="Un projet parmi d'autres">
        {CONSENTS.mobilityNote}
      </FormNotice>
    </div>
  );
}
