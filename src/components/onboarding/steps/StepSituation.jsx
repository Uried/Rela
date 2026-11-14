import SelectField from "../../form/SelectField";
import TextAreaField from "../../form/TextAreaField";
import {
  CHILDREN_OPTIONS,
  MARITAL_STATUS,
} from "../../../data/onboardingContent";
import "../onboarding.css";

export default function StepSituation({ data, update, touch, errors, touched }) {
  return (
    <div className="ob-form">
      <div className="ob-row">
        <SelectField
          id="situationMatrimoniale"
          label="Situation matrimoniale"
          required
          value={data.situationMatrimoniale}
          onChange={(e) => update("situationMatrimoniale", e.target.value)}
          onBlur={() => touch("situationMatrimoniale")}
          error={errors.situationMatrimoniale}
          touched={touched.situationMatrimoniale}
          options={MARITAL_STATUS}
        />
        <SelectField
          id="enfants"
          label="Enfants"
          required
          value={data.enfants}
          onChange={(e) => update("enfants", e.target.value)}
          onBlur={() => touch("enfants")}
          error={errors.enfants}
          touched={touched.enfants}
          options={CHILDREN_OPTIONS}
        />
      </div>

      <TextAreaField
        id="situationDescription"
        label="Décrivez votre situation personnelle"
        required
        value={data.situationDescription}
        onChange={(e) => update("situationDescription", e.target.value)}
        onBlur={() => touch("situationDescription")}
        error={errors.situationDescription}
        touched={touched.situationDescription}
        hint="Quelques lignes suffisent — où vous en êtes, ce qui compte pour vous."
        placeholder="Ex. : Installée à Abidjan depuis cinq ans, je mène une vie stable et entourée…"
      />

      <TextAreaField
        id="recherche"
        label="Que recherchez-vous dans une relation ?"
        required
        value={data.recherche}
        onChange={(e) => update("recherche", e.target.value)}
        onBlur={() => touch("recherche")}
        error={errors.recherche}
        touched={touched.recherche}
        hint="Les qualités, l'état d'esprit ou le projet que vous attendez chez un partenaire."
        placeholder="Ex. : Quelqu'un de posé et de sincère, prêt à s'engager dans une vie commune…"
      />

      <TextAreaField
        id="vision"
        label="Votre vision de la vie à deux"
        required
        value={data.vision}
        onChange={(e) => update("vision", e.target.value)}
        onBlur={() => touch("vision")}
        error={errors.vision}
        touched={touched.vision}
        hint="Comment imaginez-vous le quotidien, les projets, le foyer ?"
        placeholder="Ex. : Pour moi, la vie à deux repose sur la confiance, des projets partagés…"
      />
    </div>
  );
}
