import { Briefcase, GraduationCap } from "lucide-react";
import RepeatableGroup from "../RepeatableGroup";
import SelectField from "../../form/SelectField";
import TextField from "../../form/TextField";
import { JOB_STATUS, STUDY_LEVELS } from "../../../data/onboardingContent";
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
    placeholder: "Ex. : Université de Cocody",
  },
  { name: "annee", label: "Année d'obtention", placeholder: "Ex. : 2019" },
];

const EXPERIENCE_FIELDS = [
  {
    name: "poste",
    label: "Poste occupé",
    required: true,
    placeholder: "Ex. : Comptable",
  },
  {
    name: "organisation",
    label: "Entreprise / organisation",
    placeholder: "Ex. : Groupe Atlantis",
  },
  {
    name: "periode",
    label: "Période",
    placeholder: "Ex. : 2020 — aujourd'hui",
  },
];

export default function StepParcours({ data, update, touch, errors, touched }) {
  return (
    <div className="ob-form">
      <p className="ob-subhead">
        <GraduationCap size={15} aria-hidden="true" />
        Formation
      </p>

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
        hint="facultatif"
        entries={data.diplomes}
        onChange={(v) => update("diplomes", v)}
        fields={DIPLOMA_FIELDS}
        addLabel="Ajouter un diplôme"
        emptyLabel="Aucun diplôme ajouté pour le moment."
        error={errors.diplomes}
        touched={touched.diplomes}
      />

      <p className="ob-subhead">
        <Briefcase size={15} aria-hidden="true" />
        Parcours professionnel
      </p>

      <div className="ob-row">
        <SelectField
          id="situationPro"
          label="Situation professionnelle"
          required
          value={data.situationPro}
          onChange={(e) => update("situationPro", e.target.value)}
          onBlur={() => touch("situationPro")}
          error={errors.situationPro}
          touched={touched.situationPro}
          options={JOB_STATUS}
        />
        <TextField
          id="profession"
          label="Profession actuelle"
          required
          value={data.profession}
          onChange={(e) => update("profession", e.target.value)}
          onBlur={() => touch("profession")}
          error={errors.profession}
          touched={touched.profession}
          placeholder="Ex. : Infirmière, consultant…"
        />
      </div>

      <TextField
        id="domaineActivite"
        label="Domaine d'activité"
        required
        value={data.domaineActivite}
        onChange={(e) => update("domaineActivite", e.target.value)}
        onBlur={() => touch("domaineActivite")}
        error={errors.domaineActivite}
        touched={touched.domaineActivite}
        placeholder="Ex. : Santé, finance, éducation…"
      />

      <RepeatableGroup
        legend="Expériences professionnelles"
        hint="facultatif"
        entries={data.experiences}
        onChange={(v) => update("experiences", v)}
        fields={EXPERIENCE_FIELDS}
        addLabel="Ajouter une expérience"
        emptyLabel="Aucune expérience ajoutée pour le moment."
        error={errors.experiences}
        touched={touched.experiences}
      />
    </div>
  );
}
