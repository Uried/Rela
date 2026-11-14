import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import TextField from "../components/form/TextField";
import PasswordField from "../components/form/PasswordField";
import CheckboxField from "../components/form/CheckboxField";
import FormNotice from "../components/form/FormNotice";
import Button from "../components/common/Button";
import { FIELD_ERRORS, LOGIN_FORM } from "../data/authContent";
import { ROUTES } from "../routes/routes";
import { isEmail, required } from "../utils/validation";
import "./auth.css";

const EMPTY = { email: "", password: "" };

function validate(values) {
  const errors = {};
  if (!required(values.email)) errors.email = FIELD_ERRORS.required;
  else if (!isEmail(values.email)) errors.email = FIELD_ERRORS.email;
  if (!required(values.password)) errors.password = FIELD_ERRORS.required;
  return errors;
}

export default function Connexion() {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [remember, setRemember] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const errors = useMemo(() => validate(values), [values]);
  const hasErrors = Object.keys(errors).length > 0;

  const setField = (name) => (e) =>
    setValues((v) => ({ ...v, [name]: e.target.value }));
  const touch = (name) => () =>
    setTouched((t) => ({ ...t, [name]: true }));

  const onSubmit = (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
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
        <h1 className="auth-head__title">{LOGIN_FORM.title}</h1>
        <p className="auth-head__subtitle">{LOGIN_FORM.subtitle}</p>
      </header>

      {done ? (
        <div className="auth-done">
          <FormNotice variant="success" title={LOGIN_FORM.demo.title}>
            {LOGIN_FORM.demo.text}
          </FormNotice>
          <p className="auth-alt">
            {LOGIN_FORM.altText}{" "}
            <Link to={LOGIN_FORM.altLink.to}>{LOGIN_FORM.altLink.label}</Link>
          </p>
        </div>
      ) : (
        <form className="auth-form" onSubmit={onSubmit} noValidate>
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

          <PasswordField
            id="password"
            label="Mot de passe"
            required
            value={values.password}
            onChange={setField("password")}
            onBlur={touch("password")}
            error={errors.password}
            touched={touched.password}
            autoComplete="current-password"
            placeholder="••••••••"
          />

          <div className="auth-form__meta">
            <CheckboxField
              id="remember"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            >
              Se souvenir de moi
            </CheckboxField>
            <Link to={ROUTES.forgotPassword} className="auth-form__forgot">
              Mot de passe oublié ?
            </Link>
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
                {LOGIN_FORM.submitting}
              </>
            ) : (
              LOGIN_FORM.submit
            )}
          </Button>
        </form>
      )}

      {!done && (
        <p className="auth-alt">
          {LOGIN_FORM.altText}{" "}
          <Link to={LOGIN_FORM.altLink.to}>{LOGIN_FORM.altLink.label}</Link>
        </p>
      )}
    </>
  );
}
