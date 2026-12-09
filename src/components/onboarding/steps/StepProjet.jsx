import { Flag, Info } from "lucide-react";
import SelectField from "../../form/SelectField";
import TextAreaField from "../../form/TextAreaField";
import TextField from "../../form/TextField";
import {
  CANADA_PROGRESS,
  COMPLETION_TEXT,
  PROVINCES,
} from "../../../data/onboardingContent";
import { CRS_INFO } from "../../../data/requesterContent";
import "../onboarding.css";

export default function StepProjet({ data, update, touch, errors, touched }) {
  return (
    <div className="ob-form">
      <div className="ob-projet">
        <p className="ob-projet__flag">
          <Flag size={14} aria-hidden="true" />
          Le cœur de votre profil
        </p>
        <SelectField
          id="province"
          label="Province canadienne envisagée"
          required
          value={data.province}
          onChange={(e) => update("province", e.target.value)}
          onBlur={() => touch("province")}
          error={errors.province}
          touched={touched.province}
          options={PROVINCES}
        />
        <SelectField
          id="avancement"
          label="Niveau d'avancement du projet"
          required
          value={data.avancement}
          onChange={(e) => update("avancement", e.target.value)}
          onBlur={() => touch("avancement")}
          error={errors.avancement}
          touched={touched.avancement}
          options={CANADA_PROGRESS}
        />
      </div>

      <TextAreaField
        id="projetDescription"
        label="Précisions sur votre projet"
        optional
        value={data.projetDescription}
        onChange={(e) => update("projetDescription", e.target.value)}
        hint="Calendrier envisagé, étapes déjà franchies, questions ouvertes…"
        rows={3}
      />

      <div className="ob-crs">
        <div className="ob-crs__head">
          <p className="ob-crs__title">{CRS_INFO.title}</p>
          <span className="ob-crs__status">{CRS_INFO.statusLabel}</span>
        </div>
        <TextField
          id="crs"
          label={CRS_INFO.fieldLabel}
          optional
          value={data.crs}
          onChange={(e) => update("crs", e.target.value)}
          onBlur={() => touch("crs")}
          error={errors.crs}
          touched={touched.crs}
          inputMode="numeric"
          placeholder="Ex. : 478"
        />
        <p className="ob-crs__warning">
          <Info size={14} aria-hidden="true" />
          {CRS_INFO.warning}
        </p>
      </div>

      <p className="ob-note">{COMPLETION_TEXT.mobilityNote}</p>
    </div>
  );
}
