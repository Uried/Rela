import RepeatableGroup from "../RepeatableGroup";
import SelectField from "../../form/SelectField";
import TextField from "../../form/TextField";
import { STUDY_LEVELS } from "../../../data/onboardingContent";
import "../onboarding.css";

const DIPLOMA_FIELDS = [
  {
    name: "intitule",
    label: "Intitulé du diplôme",
    required: true,
    placeholder: "Ex. : Licence en gestion",
  },
  {
    name: "etablissement",
    label: "Établissement",
    optional: true,
    placeholder: "Ex. : Université de Cocody",
  },
  {
    name: "annee",
    label: "Année d'obtention",
    optional: true,
    placeholder: "Ex. : 2019",
  },
];

export default function StepFormation({ data, update, touch, errors, touched }) {
  return (
    <div className="ob-form">
      <div className="ob-row">
        <SelectField
          id="niveauEtudes"
          label="Niveau d'études"
          required
          value={data.niveauEtudes}
          onChange={(e) => update("niveauEtudes", e.target.value)}
          onBlur={() => touch("niveauEtudes")}
          error={errors.niveauEtudes}
          touched={touched.niveauEtudes}
          options={STUDY_LEVELS}
        />
        <TextField
          id="domaineFormation"
          label="Domaine de formation"
          required
          value={data.domaineFormation}
          onChange={(e) => update("domaineFormation", e.target.value)}
          onBlur={() => touch("domaineFormation")}
          error={errors.domaineFormation}
          touched={touched.domaineFormation}
          placeholder="Ex. : Gestion, santé, informatique…"
        />
      </div>

      <RepeatableGroup
        legend="Diplômes obtenus"
        hint="ajoutez-en autant que nécessaire"
        entries={data.diplomes}
        onChange={(v) => update("diplomes", v)}
        fields={DIPLOMA_FIELDS}
        addLabel="Ajouter un diplôme"
        emptyLabel="Aucun diplôme ajouté pour le moment."
        error={errors.diplomes}
        touched={touched.diplomes}
      />
    </div>
  );
}
