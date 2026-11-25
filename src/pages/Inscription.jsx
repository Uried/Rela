import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, LoaderCircle, Lock } from "lucide-react";
import TextField from "../components/form/TextField";
import SelectField from "../components/form/SelectField";
import ChipGroup from "../components/form/ChipGroup";
import PasswordField from "../components/form/PasswordField";
import PasswordRequirements from "../components/form/PasswordRequirements";
import CheckboxField from "../components/form/CheckboxField";
import Button from "../components/common/Button";
import { FIELD_ERRORS, SHARING, SIGNUP_FORM } from "../data/authContent";
import { BRAND } from "../data/brand";
import {
  COUNTRIES,
  MARITAL_STATUS,
  SEXES,
} from "../data/onboardingContent";
import { ROUTES } from "../routes/routes";
import { useApp } from "../context/AppContext";
import { computeAge } from "../utils/profileValidation";
import { patchProfileData } from "../utils/profileStore";
import {
  isEmail,
  isPasswordValid,
  isPhone,
  required,
} from "../utils/validation";
import "./auth.css";

const EMPTY = {
  prenom: "",
  nom: "",
  pseudo: "",
  email: "",
  telephone: "",
  birthDate: "",
  sexe: "",
  paysResidence: "",
  ville: "",
  situationMatrimoniale: "",
  password: "",
  confirm: "",
};

const EMPTY_GRANTS = { phone: false, email: false, other: false };

function validate(values, cgu, understood) {
  const errors = {};
  if (!required(values.prenom)) errors.prenom = FIELD_ERRORS.required;
  if (!required(values.nom)) errors.nom = FIELD_ERRORS.required;
  if (!required(values.pseudo)) errors.pseudo = FIELD_ERRORS.required;
  if (!required(values.email)) errors.email = FIELD_ERRORS.required;
  else if (!isEmail(values.email)) errors.email = FIELD_ERRORS.email;
  if (!required(values.telephone)) errors.telephone = FIELD_ERRORS.required;
  else if (!isPhone(values.telephone)) {
    errors.telephone = FIELD_ERRORS.phone;
  }
  if (!required(values.birthDate)) {
    errors.birthDate = FIELD_ERRORS.required;
  } else {
    const age = computeAge(values.birthDate);
    if (age === null) errors.birthDate = FIELD_ERRORS.dateInvalid;
    else if (age < 18) errors.birthDate = FIELD_ERRORS.underage;
  }
  if (!required(values.sexe)) errors.sexe = FIELD_ERRORS.required;
  if (!required(values.paysResidence)) {
    errors.paysResidence = FIELD_ERRORS.required;
  }
  if (!required(values.ville)) errors.ville = FIELD_ERRORS.required;
  if (!required(values.situationMatrimoniale)) {
    errors.situationMatrimoniale = FIELD_ERRORS.required;
  }
  if (!required(values.password)) errors.password = FIELD_ERRORS.required;
  else if (!isPasswordValid(values.password)) {
    errors.password = FIELD_ERRORS.password;
  }
  if (!required(values.confirm)) errors.confirm = FIELD_ERRORS.required;
  else if (values.confirm !== values.password) {
    errors.confirm = FIELD_ERRORS.confirm;
  }
  if (!understood) errors.understood = FIELD_ERRORS.understood;
  if (!cgu) errors.cgu = FIELD_ERRORS.cgu;
  return errors;
}

export default function Inscription() {
  const navigate = useNavigate();
  const { signIn } = useApp();
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [cgu, setCgu] = useState(false);
  const [understood, setUnderstood] = useState(false);
  const [grants, setGrants] = useState(EMPTY_GRANTS);
  const [consentTouched, setConsentTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const errors = useMemo(
    () => validate(values, cgu, understood),
    [values, cgu, understood],
  );
  const hasErrors = Object.keys(errors).length > 0;
  const age = computeAge(values.birthDate);

  const setField = (name) => (e) =>
    setValues((v) => ({ ...v, [name]: e.target.value }));
  const touch = (name) => () =>
    setTouched((t) => ({ ...t, [name]: true }));
  const setGrant = (key) => (e) =>
    setGrants((g) => ({ ...g, [key]: e.target.checked }));

  const onSubmit = (e) => {
    e.preventDefault();
    setTouched(
      Object.fromEntries(Object.keys(EMPTY).map((k) => [k, true])),
    );
    setConsentTouched(true);
    if (hasErrors) return;
    setSubmitting(true);
    window.setTimeout(() => {
      signIn({
        prenom: values.prenom,
        nom: values.nom,
        pseudo: values.pseudo,
        email: values.email,
      });
      patchProfileData({
        pseudo: values.pseudo,
        birthDate: values.birthDate,
        sexe: values.sexe,
        paysResidence: values.paysResidence,
        ville: values.ville,
        situationMatrimoniale: values.situationMatrimoniale,
        consentGrants: grants,
      });
      navigate(ROUTES.createProfile);
    }, 700);
  };

  return (
    <>
      <header className="auth-head">
        <h1 className="auth-head__title">{SIGNUP_FORM.title}</h1>
        <p className="auth-head__subtitle">{SIGNUP_FORM.subtitle}</p>
      </header>

      <form className="auth-form" onSubmit={onSubmit} noValidate>
          <p className="auth-group__title">
            {SIGNUP_FORM.groups.account}
          </p>

          <div className="auth-form__row">
            <TextField
              id="prenom"
              label="Prénom"
              required
              value={values.prenom}
              onChange={setField("prenom")}
              onBlur={touch("prenom")}
              error={errors.prenom}
              touched={touched.prenom}
              autoComplete="given-name"
              placeholder="Awa"
            />
            <TextField
              id="nom"
              label="Nom"
              required
              value={values.nom}
              onChange={setField("nom")}
              onBlur={touch("nom")}
              error={errors.nom}
              touched={touched.nom}
              autoComplete="family-name"
              placeholder="Diallo"
            />
          </div>

          <TextField
            id="pseudo"
            label="Pseudo"
            required
            value={values.pseudo}
            onChange={setField("pseudo")}
            onBlur={touch("pseudo")}
            error={errors.pseudo}
            touched={touched.pseudo}
            autoComplete="nickname"
            hint="Nom d'affichage visible par les autres membres."
            placeholder="Ex. : Awa D."
          />

          <TextField
            id="email"
            label="Adresse e-mail"
            type="email"
            required
            value={values.email}
            onChange={setField("email")}
            onBlur={touch("email")}
            error={errors.email}
            touched={touched.email}
            autoComplete="email"
            placeholder="vous@exemple.com"
          />

          <div className="auth-form__password">
            <PasswordField
              id="password"
              label="Mot de passe"
              required
              value={values.password}
              onChange={setField("password")}
              onBlur={touch("password")}
              error={errors.password}
              touched={touched.password}
              autoComplete="new-password"
              placeholder="••••••••"
            />
            <PasswordRequirements value={values.password} />
          </div>

          <PasswordField
            id="confirm"
            label="Confirmation du mot de passe"
            required
            value={values.confirm}
            onChange={setField("confirm")}
            onBlur={touch("confirm")}
            error={errors.confirm}
            touched={touched.confirm}
            autoComplete="new-password"
            placeholder="••••••••"
          />

          <p className="auth-group__title auth-group__title--spaced">
            {SIGNUP_FORM.groups.personal}
          </p>

          <TextField
            id="birthDate"
            label="Date de naissance"
            type="date"
            required
            value={values.birthDate}
            onChange={setField("birthDate")}
            onBlur={touch("birthDate")}
            error={errors.birthDate}
            touched={touched.birthDate}
            autoComplete="bday"
            hint={
              age !== null && age >= 18
                ? `Âge calculé : ${age} ans — jamais affiché publiquement.`
                : SIGNUP_FORM.birthHint
            }
          />

          <ChipGroup
            id="sexe"
            label="Sexe"
            required
            multiple={false}
            options={SEXES}
            value={values.sexe}
            onChange={(v) => {
              setValues((s) => ({ ...s, sexe: v }));
              touch("sexe")();
            }}
            error={errors.sexe}
            touched={touched.sexe}
          />

          <div className="auth-form__row">
            <SelectField
              id="paysResidence"
              label="Pays de résidence"
              required
              value={values.paysResidence}
              onChange={setField("paysResidence")}
              onBlur={touch("paysResidence")}
              error={errors.paysResidence}
              touched={touched.paysResidence}
              options={COUNTRIES}
            />
            <TextField
              id="ville"
              label="Ville de résidence"
              required
              value={values.ville}
              onChange={setField("ville")}
              onBlur={touch("ville")}
              error={errors.ville}
              touched={touched.ville}
              autoComplete="address-level2"
              placeholder="Ex. : Abidjan"
            />
          </div>

          <TextField
            id="telephone"
            label="Numéro de téléphone"
            type="tel"
            required
            value={values.telephone}
            onChange={setField("telephone")}
            onBlur={touch("telephone")}
            error={errors.telephone}
            touched={touched.telephone}
            autoComplete="tel"
            placeholder="+225 07 00 00 00 00"
          />

          <SelectField
            id="situationMatrimoniale"
            label="Situation matrimoniale"
            required
            value={values.situationMatrimoniale}
            onChange={setField("situationMatrimoniale")}
            onBlur={touch("situationMatrimoniale")}
            error={errors.situationMatrimoniale}
            touched={touched.situationMatrimoniale}
            options={MARITAL_STATUS}
          />

          <section
            className="auth-sharing"
            aria-labelledby="sharing-title"
          >
            <p className="auth-sharing__title" id="sharing-title">
              <Lock size={15} aria-hidden="true" />
              {SHARING.title}
            </p>

            {SHARING.intro.map((p) => (
              <p key={p.slice(0, 24)} className="auth-sharing__text">
                {p}
              </p>
            ))}

            <ul className="auth-sharing__rules">
              {SHARING.rules.map((rule) => (
                <li key={rule}>
                  <Check size={14} strokeWidth={2.4} aria-hidden="true" />
                  {rule}
                </li>
              ))}
            </ul>

            <p className="auth-sharing__grants-title">
              {SHARING.grantsTitle}
            </p>
            <div className="auth-sharing__grants">
              {SHARING.grants.map((grant) => (
                <CheckboxField
                  key={grant.key}
                  id={`grant-${grant.key}`}
                  checked={grants[grant.key]}
                  onChange={setGrant(grant.key)}
                >
                  {grant.label}
                  {grant.hint && (
                    <span className="opt"> {grant.hint}</span>
                  )}
                </CheckboxField>
              ))}
            </div>

            <CheckboxField
              id="understood"
              checked={understood}
              onChange={(e) => {
                setUnderstood(e.target.checked);
                setConsentTouched(true);
              }}
              error={errors.understood}
              touched={consentTouched}
            >
              {SHARING.understoodLabel}
            </CheckboxField>

            <p className="auth-sharing__note">{SHARING.revokeNote}</p>
            <p className="auth-consents__privacy">
              <Link to={ROUTES.privacy}>{SHARING.privacyLink}</Link>
            </p>
          </section>

          <div className="auth-consents">
            <CheckboxField
              id="cgu"
              checked={cgu}
              onChange={(e) => {
                setCgu(e.target.checked);
                setConsentTouched(true);
              }}
              error={errors.cgu}
              touched={consentTouched}
            >
              J'accepte les{" "}
              <Link to={ROUTES.terms}>
                Conditions Générales d'Utilisation
              </Link>{" "}
              de {BRAND.name}.
            </CheckboxField>

            <p className="auth-consents__privacy">
              Consultez également notre{" "}
              <Link to={ROUTES.privacy}>Politique de confidentialité</Link>{" "}
              pour comprendre comment vos données sont protégées.
            </p>
          </div>

          <Button
            type="submit"
            size="lg"
            className="auth-form__submit"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <LoaderCircle size={18} className="btn__spin" aria-hidden="true" />
                {SIGNUP_FORM.submitting}
              </>
            ) : (
              SIGNUP_FORM.submit
            )}
          </Button>
        </form>

      <p className="auth-alt">
        {SIGNUP_FORM.altText}{" "}
        <Link to={SIGNUP_FORM.altLink.to}>{SIGNUP_FORM.altLink.label}</Link>
      </p>
    </>
  );
}
