import RepeatableGroup from "../RepeatableGroup";
import TextField from "../../form/TextField";
import "../onboarding.css";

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
    optional: true,
    placeholder: "Ex. : Groupe Atlantis",
  },
  {
    name: "periode",
    label: "Période",
    optional: true,
    placeholder: "Ex. : 2020 — aujourd'hui",
  },
];

export default function StepProfessionnel({
  data,
  update,
  touch,
  errors,
  touched,
}) {
  return (
    <div className="ob-form">
      <TextField
        id="domaineProfessionnel"
        label="Domaine professionnel"
        required
        value={data.domaineProfessionnel}
        onChange={(e) => update("domaineProfessionnel", e.target.value)}
        onBlur={() => touch("domaineProfessionnel")}
        error={errors.domaineProfessionnel}
        touched={touched.domaineProfessionnel}
        placeholder="Ex. : Santé, finance, éducation, BTP…"
      />

      <RepeatableGroup
        legend="Expériences professionnelles"
        hint="facultatif — ajoutez-en autant que nécessaire"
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
