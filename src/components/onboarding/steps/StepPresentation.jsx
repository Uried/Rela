import ChipGroup from "../../form/ChipGroup";
import TextAreaField from "../../form/TextAreaField";
import { RELATION_TYPES } from "../../../data/onboardingContent";
import "../onboarding.css";

export default function StepPresentation({
  data,
  update,
  touch,
  errors,
  touched,
}) {
  return (
    <div className="ob-form">
      <TextAreaField
        id="presentation"
        label="Petite présentation personnelle"
        required
        value={data.presentation}
        onChange={(e) => update("presentation", e.target.value)}
        onBlur={() => touch("presentation")}
        error={errors.presentation}
        touched={touched.presentation}
        hint="Racontez qui vous êtes en quelques phrases (40 caractères minimum)."
        placeholder="Ex. : Comptable à Abidjan, je prépare mon projet d'installation au Canada depuis deux ans…"
        rows={5}
        maxLength={700}
      />

      <ChipGroup
        id="relationTypes"
        label="Type de mise en relation recherché"
        required
        options={RELATION_TYPES}
        value={data.relationTypes}
        onChange={(v) => {
          update("relationTypes", v);
          touch("relationTypes");
        }}
        error={errors.relationTypes}
        touched={touched.relationTypes}
        hint="Ce que vous cherchez sur la plateforme — plusieurs choix possibles."
      />
    </div>
  );
}
