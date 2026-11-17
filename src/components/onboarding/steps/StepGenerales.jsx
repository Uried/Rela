import ChipGroup from "../../form/ChipGroup";
import SelectField from "../../form/SelectField";
import TextField from "../../form/TextField";
import {
  COUNTRIES,
  MARITAL_STATUS,
  SEXES,
} from "../../../data/onboardingContent";
import { computeAge } from "../../../utils/profileValidation";
import "../onboarding.css";

export default function StepGenerales({ data, update, touch, errors, touched }) {
  const age = computeAge(data.birthDate);

  return (
    <div className="ob-form">
      <TextField
        id="pseudo"
        label="Pseudo"
        required
        value={data.pseudo}
        onChange={(e) => update("pseudo", e.target.value)}
        onBlur={() => touch("pseudo")}
        error={errors.pseudo}
        touched={touched.pseudo}
        autoComplete="nickname"
        hint="Votre identité publique sur la plateforme — les autres membres vous verront sous ce nom."
        placeholder="Ex. : Awa D."
      />

      <TextField
        id="birthDate"
        type="date"
        label="Date de naissance"
        required
        value={data.birthDate}
        onChange={(e) => update("birthDate", e.target.value)}
        onBlur={() => touch("birthDate")}
        error={errors.birthDate}
        touched={touched.birthDate}
        autoComplete="bday"
        hint={
          age !== null && age >= 18
            ? `Âge calculé : ${age} ans — votre date exacte n'est jamais affichée publiquement.`
            : "La plateforme est réservée aux personnes majeures. Votre date exacte n'est jamais affichée publiquement."
        }
      />

      <ChipGroup
        id="sexe"
        label="Sexe"
        required
        multiple={false}
        options={SEXES}
        value={data.sexe}
        onChange={(v) => {
          update("sexe", v);
          touch("sexe");
        }}
        error={errors.sexe}
        touched={touched.sexe}
      />

      <div className="ob-row">
        <SelectField
          id="paysResidence"
          label="Pays de résidence"
          required
          value={data.paysResidence}
          onChange={(e) => update("paysResidence", e.target.value)}
          onBlur={() => touch("paysResidence")}
          error={errors.paysResidence}
          touched={touched.paysResidence}
          options={COUNTRIES}
        />
        <TextField
          id="ville"
          label="Ville de résidence"
          required
          value={data.ville}
          onChange={(e) => update("ville", e.target.value)}
          onBlur={() => touch("ville")}
          error={errors.ville}
          touched={touched.ville}
          autoComplete="address-level2"
          placeholder="Ex. : Abidjan"
        />
      </div>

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
    </div>
  );
}
