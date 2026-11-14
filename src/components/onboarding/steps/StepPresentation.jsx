import ChipGroup from "../../form/ChipGroup";
import PhotoUpload from "../../form/PhotoUpload";
import TextAreaField from "../../form/TextAreaField";
import TextField from "../../form/TextField";
import {
  INTERESTS,
  RELATION_TYPES,
  VALUES,
} from "../../../data/onboardingContent";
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
      <TextField
        id="displayName"
        label="Nom d'affichage public"
        required
        value={data.displayName}
        onChange={(e) => update("displayName", e.target.value)}
        onBlur={() => touch("displayName")}
        error={errors.displayName}
        touched={touched.displayName}
        hint="Visible par les autres membres — par exemple : Awa D."
        placeholder="Ex. : Awa D."
      />

      <TextAreaField
        id="presentation"
        label="Courte présentation"
        required
        value={data.presentation}
        onChange={(e) => update("presentation", e.target.value)}
        onBlur={() => touch("presentation")}
        error={errors.presentation}
        touched={touched.presentation}
        hint="Racontez qui vous êtes en quelques phrases (60 caractères minimum)."
        placeholder="Ex. : Curieuse de nature, je partage ma vie entre mon métier, ma famille et mes projets de voyage…"
        rows={5}
        maxLength={700}
      />

      <ChipGroup
        id="interets"
        label="Centres d'intérêt"
        required
        options={INTERESTS}
        value={data.interets}
        onChange={(v) => {
          update("interets", v);
          touch("interets");
        }}
        error={errors.interets}
        touched={touched.interets}
      />

      <ChipGroup
        id="valeurs"
        label="Vos valeurs"
        optional
        options={VALUES}
        value={data.valeurs}
        onChange={(v) => update("valeurs", v)}
      />

      <TextAreaField
        id="attentes"
        label="Vos attentes"
        optional
        value={data.attentes}
        onChange={(e) => update("attentes", e.target.value)}
        hint="Ce qui est essentiel pour vous dans la relation à venir."
        rows={3}
      />

      <ChipGroup
        id="relationType"
        label="Type de relation souhaitée"
        required
        multiple={false}
        options={RELATION_TYPES}
        value={data.relationType}
        onChange={(v) => {
          update("relationType", v);
          touch("relationType");
        }}
        error={errors.relationType}
        touched={touched.relationType}
      />

      <PhotoUpload
        id="photo"
        label="Photo de profil"
        value={data.photo}
        onChange={(v) => update("photo", v)}
      />
    </div>
  );
}
