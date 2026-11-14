import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import TextField from "../components/form/TextField";
import PasswordField from "../components/form/PasswordField";
import PasswordRequirements from "../components/form/PasswordRequirements";
import CheckboxField from "../components/form/CheckboxField";
import FormNotice from "../components/form/FormNotice";
import Button from "../components/common/Button";
import { FIELD_ERRORS, SIGNUP_FORM } from "../data/authContent";
import { ROUTES } from "../routes/routes";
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
  email: "",
  telephone: "",
  password: "",
  confirm: "",
};

function validate(values, cgu) {
  const errors = {};
  if (!required(values.prenom)) errors.prenom = FIELD_ERRORS.required;
  if (!required(values.nom)) errors.nom = FIELD_ERRORS.required;
  if (!required(values.email)) errors.email = FIELD_ERRORS.required;
  else if (!isEmail(values.email)) errors.email = FIELD_ERRORS.email;
  if (values.telephone.trim() !== "" && !isPhone(values.telephone)) {
    errors.telephone = FIELD_ERRORS.phone;
  }
  if (!required(values.password)) errors.password = FIELD_ERRORS.required;
  else if (!isPasswordValid(values.password)) {
    errors.password = FIELD_ERRORS.password;
  }
  if (!required(values.confirm)) errors.confirm = FIELD_ERRORS.required;
  else if (values.confirm !== values.password) {
    errors.confirm = FIELD_ERRORS.confirm;
  }
  if (!cgu) errors.cgu = FIELD_ERRORS.cgu;
  return errors;
}

export default function Inscription() {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [cgu, setCgu] = useState(false);
  const [publish, setPublish] = useState(false);
  const [cguTouched, setCguTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const errors = useMemo(() => validate(values, cgu), [values, cgu]);
  const hasErrors = Object.keys(errors).length > 0;

  const setField = (name) => (e) =>
    setValues((v) => ({ ...v, [name]: e.target.value }));
  const touch = (name) => () =>
    setTouched((t) => ({ ...t, [name]: true }));

  const onSubmit = (e) => {
    e.preventDefault();
    setTouched({
      prenom: true,
      nom: true,
      email: true,
      telephone: true,
      password: true,
      confirm: true,
    });
    setCguTouched(true);
    if (hasErrors) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setDone(true);
    }, 700);
  };

  return (
    <>
      <header className="auth-head">
        <h1 className="auth-head__title">{SIGNUP_FORM.title}</h1>
        <p className="auth-head__subtitle">{SIGNUP_FORM.subtitle}</p>
      </header>

      {done ? (
        <div className="auth-done">
          <FormNotice variant="success" title={SIGNUP_FORM.demo.title}>
            {SIGNUP_FORM.demo.text}
          </FormNotice>
          <p className="auth-alt">
            {SIGNUP_FORM.altText}{" "}
            <Link to={SIGNUP_FORM.altLink.to}>
              {SIGNUP_FORM.altLink.label}
            </Link>
          </p>
        </div>
      ) : (
        <form className="auth-form" onSubmit={onSubmit} noValidate>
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

          <TextField
            id="telephone"
            label="Numéro de téléphone"
            type="tel"
            optional
            value={values.telephone}
            onChange={setField("telephone")}
            onBlur={touch("telephone")}
            error={errors.telephone}
            touched={touched.telephone}
            autoComplete="tel"
            placeholder="+225 07 00 00 00 00"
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

          <div className="auth-consents">
            <CheckboxField
              id="cgu"
              checked={cgu}
              onChange={(e) => {
                setCgu(e.target.checked);
                setCguTouched(true);
              }}
              error={errors.cgu}
              touched={cguTouched}
            >
              J'accepte les{" "}
              <Link to={ROUTES.terms}>
                Conditions Générales d'Utilisation
              </Link>{" "}
              de Rela.
            </CheckboxField>

            <p className="auth-consents__privacy">
              Consultez également notre{" "}
              <Link to={ROUTES.privacy}>Politique de confidentialité</Link>{" "}
              pour comprendre comment vos données sont protégées.
            </p>

            <CheckboxField
              id="publish"
              checked={publish}
              onChange={(e) => setPublish(e.target.checked)}
            >
              J'accepte que mon profil soit présenté aux autres membres de
              Rela.{" "}
              <span className="opt">
                Facultatif — modifiable à tout moment.
              </span>
            </CheckboxField>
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
      )}

      {!done && (
        <p className="auth-alt">
          {SIGNUP_FORM.altText}{" "}
          <Link to={SIGNUP_FORM.altLink.to}>{SIGNUP_FORM.altLink.label}</Link>
        </p>
      )}
    </>
  );
}
