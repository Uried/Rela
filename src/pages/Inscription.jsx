import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  LoaderCircle,
  Lock,
} from "lucide-react";
import TextField from "../components/form/TextField";
import SelectField from "../components/form/SelectField";
import ChipGroup from "../components/form/ChipGroup";
import PasswordField from "../components/form/PasswordField";
import PasswordRequirements from "../components/form/PasswordRequirements";
import CheckboxField from "../components/form/CheckboxField";
import Button from "../components/common/Button";
import RequesterTypeCards from "../components/onboarding/RequesterTypeCards";
import { FIELD_ERRORS, SHARING, SIGNUP_FORM } from "../data/authContent";
import { BRAND } from "../data/brand";
import {
  COUNTRIES,
  MARITAL_STATUS,
  SEXES,
} from "../data/onboardingContent";
import { REQUESTER_TEXT } from "../data/requesterContent";
import { ROUTES } from "../routes/routes";
import { useApp } from "../context/AppContext";
import { computeAge } from "../utils/profileValidation";
import { saveProfileDraft } from "../utils/profileStore";
import {
  isEmail,
  isPasswordValid,
  isPhone,
  required,
} from "../utils/validation";
import { cn } from "../utils/cn";
import "./auth.css";

const EMPTY = {
  email: "",
  password: "",
  confirm: "",
  prenom: "",
  nom: "",
  pseudo: "",
  birthDate: "",
  sexe: "",
  situationMatrimoniale: "",
  paysResidence: "",
  ville: "",
  telephone: "",
  typeRequerant: "",
};

const SIGNUP_STEPS = [
  { id: "compte", label: "Compte" },
  { id: "identite", label: "Identité" },
  { id: "localisation", label: "Localisation" },
  { id: "type", label: "Type de profil" },
];

function validateStep(step, values, cgu, understood) {
  const errors = {};
  const req = (k) => {
    if (!required(values[k])) errors[k] = FIELD_ERRORS.required;
  };

  if (step === 0) {
    req("email");
    if (!errors.email && !isEmail(values.email)) {
      errors.email = FIELD_ERRORS.email;
    }
    req("password");
    if (!errors.password && !isPasswordValid(values.password)) {
      errors.password = FIELD_ERRORS.password;
    }
    req("confirm");
    if (!errors.confirm && values.confirm !== values.password) {
      errors.confirm = FIELD_ERRORS.confirm;
    }
  }

  if (step === 1) {
    req("prenom");
    req("nom");
    req("pseudo");
    if (!required(values.birthDate)) {
      errors.birthDate = FIELD_ERRORS.required;
    } else {
      const age = computeAge(values.birthDate);
      if (age === null) errors.birthDate = FIELD_ERRORS.dateInvalid;
      else if (age < 18) errors.birthDate = FIELD_ERRORS.underage;
    }
    req("sexe");
    req("situationMatrimoniale");
  }

  if (step === 2) {
    req("paysResidence");
    req("ville");
    req("telephone");
    if (!errors.telephone && !isPhone(values.telephone)) {
      errors.telephone = FIELD_ERRORS.phone;
    }
  }

  if (step === 3) {
    if (!required(values.typeRequerant)) {
      errors.typeRequerant = REQUESTER_TEXT.requiredError;
    }
    if (!understood) errors.understood = FIELD_ERRORS.understood;
    if (!cgu) errors.cgu = FIELD_ERRORS.cgu;
  }

  return errors;
}

const STEP_FIELDS = [
  ["email", "password", "confirm"],
  ["prenom", "nom", "pseudo", "birthDate", "sexe", "situationMatrimoniale"],
  ["paysResidence", "ville", "telephone"],
  ["typeRequerant"],
];

export default function Inscription() {
  const navigate = useNavigate();
  const { signIn } = useApp();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [cgu, setCgu] = useState(false);
  const [understood, setUnderstood] = useState(false);
  const [consentTouched, setConsentTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const errors = useMemo(
    () => validateStep(step, values, cgu, understood),
    [step, values, cgu, understood],
  );
  const isLast = step === SIGNUP_STEPS.length - 1;
  const age = computeAge(values.birthDate);

  const setField = (name) => (e) =>
    setValues((v) => ({ ...v, [name]: e.target.value }));
  const touch = (name) => () =>
    setTouched((t) => ({ ...t, [name]: true }));

  const touchStep = () => {
    setTouched((t) => ({
      ...t,
      ...Object.fromEntries(STEP_FIELDS[step].map((k) => [k, true])),
    }));
    if (isLast) setConsentTouched(true);
  };

  const goNext = () => {
    if (Object.keys(errors).length > 0) {
      touchStep();
      return;
    }
    if (!isLast) {
      setStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      signIn({
        prenom: values.prenom,
        nom: values.nom,
        pseudo: values.pseudo,
        email: values.email,
      });
      saveProfileDraft({
        pseudo: values.pseudo,
        birthDate: values.birthDate,
        sexe: values.sexe,
        paysResidence: values.paysResidence,
        ville: values.ville,
        situationMatrimoniale: values.situationMatrimoniale,
        typeRequerant: values.typeRequerant,
        termsAcceptance: { acceptedAt: new Date().toISOString(), version: "demo-platform-v1" },
      }, 1);
      navigate(ROUTES.createProfile);
    }, 700);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    goNext();
  };

  return (
    <>
      <header className="auth-head">
        <h1 className="auth-head__title">{SIGNUP_FORM.title}</h1>
        <p className="auth-head__subtitle">{SIGNUP_FORM.subtitle}</p>
      </header>

      <ol className="auth-steps" aria-label="Progression de l'inscription">
        {SIGNUP_STEPS.map((s, i) => (
          <li
            key={s.id}
            className={cn(
              "auth-steps__item",
              i === step && "is-current",
              i < step && "is-done",
            )}
            aria-current={i === step ? "step" : undefined}
          >
            <span className="auth-steps__dot" aria-hidden="true">
              {i < step ? <Check size={12} strokeWidth={3} /> : i + 1}
            </span>
            <span className="auth-steps__label">{s.label}</span>
          </li>
        ))}
      </ol>

      <form className="auth-form" onSubmit={onSubmit} noValidate>
        {step === 0 && (
          <>
            <p className="auth-group__title">
              {SIGNUP_FORM.groups.account}
            </p>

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
          </>
        )}

        {step === 1 && (
          <>
            <p className="auth-group__title">
              {SIGNUP_FORM.groups.personal}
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
          </>
        )}

        {step === 2 && (
          <>
            <p className="auth-group__title">
              {SIGNUP_FORM.groups.location}
            </p>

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
                placeholder="Ex. : Douala"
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
              placeholder="+237 6 00 00 00 00"
            />
          </>
        )}

        {step === 3 && (
          <>
            <p className="auth-group__title">{REQUESTER_TEXT.stepTitle}</p>
            <p className="auth-step-sub">{REQUESTER_TEXT.stepSub}</p>

            <RequesterTypeCards
              value={values.typeRequerant}
              onChange={(v) => {
                setValues((s) => ({ ...s, typeRequerant: v }));
                touch("typeRequerant")();
              }}
              error={errors.typeRequerant}
              touched={touched.typeRequerant}
            />
            <p className="reqtype__disclaimer">{REQUESTER_TEXT.disclaimer}</p>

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
          </>
        )}

        <div className="auth-stepnav">
          {step > 0 && (
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setStep((s) => s - 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Retour
            </Button>
          )}
          <Button
            type="submit"
            size="lg"
            className="auth-stepnav__next"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <LoaderCircle size={18} className="btn__spin" aria-hidden="true" />
                {SIGNUP_FORM.submitting}
              </>
            ) : isLast ? (
              SIGNUP_FORM.submit
            ) : (
              <>
                Suivant
                <ArrowRight size={16} aria-hidden="true" />
              </>
            )}
          </Button>
        </div>
      </form>

      <p className="auth-alt">
        {SIGNUP_FORM.altText}{" "}
        <Link to={SIGNUP_FORM.altLink.to}>{SIGNUP_FORM.altLink.label}</Link>
      </p>
    </>
  );
}
