import ChipGroup from "../../form/ChipGroup";
import SelectField from "../../form/SelectField";
import TextField from "../../form/TextField";
import { COUNTRIES, SEXES } from "../../../data/onboardingContent";
import { computeAge } from "../../../utils/profileValidation";
import "../onboarding.css";

export default function StepIdentite({ data, update, touch, errors, touched }) {
  const age = computeAge(data.birthDate);

  return (
    <div className="ob-form">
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
            ? `Âge calculé : ${age} ans`
            : "La plateforme est réservée aux personnes majeures."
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
          id="nationalite"
          label="Nationalité"
          required
          value={data.nationalite}
          onChange={(e) => update("nationalite", e.target.value)}
          onBlur={() => touch("nationalite")}
          error={errors.nationalite}
          touched={touched.nationalite}
          options={COUNTRIES}
        />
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
      </div>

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
  );
}
