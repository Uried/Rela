import { Award } from "lucide-react";
import SelectField from "../../form/SelectField";
import TextField from "../../form/TextField";
import { LANGUAGE_SELF_LEVELS } from "../../../data/onboardingContent";
import "../onboarding.css";

export default function StepLangues({ data, update, touch, errors, touched }) {
  return (
    <div className="ob-form">
      <div className="ob-row">
        <SelectField
          id="niveauFrancais"
          label="Niveau de français"
          required
          value={data.niveauFrancais}
          onChange={(e) => update("niveauFrancais", e.target.value)}
          onBlur={() => touch("niveauFrancais")}
          error={errors.niveauFrancais}
          touched={touched.niveauFrancais}
          options={LANGUAGE_SELF_LEVELS}
        />
        <SelectField
          id="niveauAnglais"
          label="Niveau d'anglais"
          required
          value={data.niveauAnglais}
          onChange={(e) => update("niveauAnglais", e.target.value)}
          onBlur={() => touch("niveauAnglais")}
          error={errors.niveauAnglais}
          touched={touched.niveauAnglais}
          options={LANGUAGE_SELF_LEVELS}
        />
      </div>

      <p className="ob-subhead">
        <Award size={15} aria-hidden="true" />
        Résultats aux tests linguistiques
        <span className="ob-subhead__opt">facultatif</span>
      </p>

      <div className="ob-row ob-row--three">
        <TextField
          id="tcf"
          label="TCF"
          optional
          value={data.tcf}
          onChange={(e) => update("tcf", e.target.value)}
          placeholder="Ex. : C1"
        />
        <TextField
          id="tef"
          label="TEF"
          optional
          value={data.tef}
          onChange={(e) => update("tef", e.target.value)}
          placeholder="Ex. : B2"
        />
        <TextField
          id="ielts"
          label="IELTS"
          optional
          value={data.ielts}
          onChange={(e) => update("ielts", e.target.value)}
          placeholder="Ex. : 7.5"
        />
      </div>

      <p className="ob-note">
        Renseignez uniquement les tests que vous avez effectivement passés. Ces
        résultats sont déclaratifs et ne font l'objet d'aucune vérification
        automatique.
      </p>
    </div>
  );
}
