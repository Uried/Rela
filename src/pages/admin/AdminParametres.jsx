import { useState } from "react";
import { Bell, Lock, ShieldCheck, User } from "lucide-react";
import Button from "../../components/common/Button";
import CheckboxField from "../../components/form/CheckboxField";
import FormNotice from "../../components/form/FormNotice";
import PasswordField from "../../components/form/PasswordField";
import PasswordRequirements from "../../components/form/PasswordRequirements";
import { useAdmin } from "../../context/AdminContext";
import { isPasswordValid, required } from "../../utils/validation";

const PREFS = [
  { key: "reports", label: "Nouveaux signalements", text: "Être notifié lorsqu'un membre signale un profil." },
  { key: "payments", label: "Paiements confirmés", text: "Être notifié de chaque transaction confirmée." },
  { key: "members", label: "Nouvelles inscriptions", text: "Être notifié de chaque nouveau membre." },
];

export default function AdminParametres() {
  const { adminUser } = useAdmin();
  const [pwd, setPwd] = useState({ current: "", next: "", confirm: "" });
  const [touched, setTouched] = useState({});
  const [done, setDone] = useState(false);
  const [prefs, setPrefs] = useState({ reports: true, payments: true, members: false });

  const errors = {
    current: touched.current && !required(pwd.current) ? "Requis" : null,
    next:
      touched.next && !isPasswordValid(pwd.next)
        ? "Le mot de passe ne respecte pas les exigences"
        : null,
    confirm:
      touched.confirm && pwd.confirm !== pwd.next
        ? "Les mots de passe ne correspondent pas"
        : null,
  };

  const submit = (e) => {
    e.preventDefault();
    setTouched({ current: true, next: true, confirm: true });
    if (!required(pwd.current) || !isPasswordValid(pwd.next) || pwd.confirm !== pwd.next) return;
    setDone(true);
    setPwd({ current: "", next: "", confirm: "" });
    setTouched({});
  };

  return (
    <div className="admp">
      <header className="admp__head">
        <h1 className="admp__title">Paramètres</h1>
        <p className="admp__sub">Compte administrateur et préférences.</p>
      </header>

      <section className="ablock">
        <h2 className="ablock__title">
          <User size={14} aria-hidden="true" /> Compte administrateur
        </h2>
        <dl className="adrows">
          <div className="adrow"><dt>Nom</dt><dd>{adminUser.name}</dd></div>
          <div className="adrow"><dt>Rôle</dt><dd>{adminUser.role}</dd></div>
          <div className="adrow"><dt>E-mail</dt><dd>{adminUser.email}</dd></div>
        </dl>
      </section>

      <section className="ablock">
        <h2 className="ablock__title">
          <Lock size={14} aria-hidden="true" /> Mot de passe
        </h2>
        <form className="db-form" onSubmit={submit} noValidate>
          <PasswordField
            id="adm-pwd-current" label="Mot de passe actuel" required
            value={pwd.current}
            onChange={(e) => setPwd({ ...pwd, current: e.target.value })}
            onBlur={() => setTouched((t) => ({ ...t, current: true }))}
            error={errors.current} touched={touched.current}
            autoComplete="current-password"
          />
          <div>
            <PasswordField
              id="adm-pwd-next" label="Nouveau mot de passe" required
              value={pwd.next}
              onChange={(e) => setPwd({ ...pwd, next: e.target.value })}
              onBlur={() => setTouched((t) => ({ ...t, next: true }))}
              error={errors.next} touched={touched.next}
              autoComplete="new-password"
            />
            <PasswordRequirements value={pwd.next} />
          </div>
          <PasswordField
            id="adm-pwd-confirm" label="Confirmer le nouveau mot de passe" required
            value={pwd.confirm}
            onChange={(e) => setPwd({ ...pwd, confirm: e.target.value })}
            onBlur={() => setTouched((t) => ({ ...t, confirm: true }))}
            error={errors.confirm} touched={touched.confirm}
            autoComplete="new-password"
          />
          <div className="db-actions">
            <Button type="submit">Enregistrer</Button>
          </div>
        </form>
        {done && (
          <FormNotice variant="info" title="Démonstration">
            La modification réelle sera reliée au compte sur le serveur.
          </FormNotice>
        )}
      </section>

      <section className="ablock">
        <h2 className="ablock__title">
          <Bell size={14} aria-hidden="true" /> Notifications
        </h2>
        <div className="aprefs">
          {PREFS.map((p) => (
            <div key={p.key} className="aprefs__item">
              <div>
                <p className="aprefs__label">{p.label}</p>
                <p className="aprefs__text">{p.text}</p>
              </div>
              <CheckboxField
                id={`pref-${p.key}`}
                checked={prefs[p.key]}
                onChange={(e) => setPrefs({ ...prefs, [p.key]: e.target.checked })}
              >
                {prefs[p.key] ? "Activé" : "Désactivé"}
              </CheckboxField>
            </div>
          ))}
        </div>
      </section>

      <section className="ablock">
        <h2 className="ablock__title">
          <ShieldCheck size={14} aria-hidden="true" /> Permissions &amp; plateforme
        </h2>
        <FormNotice variant="info" title="Architecture prévue">
          La gestion des rôles et permissions (super-admin, modérateur, support)
          sera implémentée côté serveur lors du raccordement backend. Les
          contrôles d'accès de cette interface sont une démonstration frontend —
          ils devront être appliqués côté serveur.
        </FormNotice>
      </section>
    </div>
  );
}
