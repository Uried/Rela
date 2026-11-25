import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, LogOut, Power, Trash2 } from "lucide-react";
import Button from "../../components/common/Button";
import FormNotice from "../../components/form/FormNotice";
import Modal from "../../components/common/Modal";
import PasswordField from "../../components/form/PasswordField";
import PasswordRequirements from "../../components/form/PasswordRequirements";
import ConsentGrants from "../../components/consent/ConsentGrants";
import { SETTINGS_TEXT as T } from "../../data/dashboardContent";
import { useApp } from "../../context/AppContext";
import { ROUTES } from "../../routes/routes";
import { isPasswordValid, required } from "../../utils/validation";
import { loadProfileData, patchProfileData } from "../../utils/profileStore";
import { cn } from "../../utils/cn";

function formatNow() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} · ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

const PWD_INITIAL = { current: "", next: "", confirm: "" };

export default function Parametres() {
  const navigate = useNavigate();
  const { signOut } = useApp();
  const [pwd, setPwd] = useState(PWD_INITIAL);
  const [pwdTouched, setPwdTouched] = useState({});
  const [pwdDone, setPwdDone] = useState(false);

  const [consent, setConsent] = useState(() => {
    const d = loadProfileData() ?? {};
    return {
      grants: d.consentGrants ?? { phone: false, email: false, other: false },
      history: d.consentHistory ?? [],
    };
  });

  const [confirm, setConfirm] = useState(null); // "deactivate" | "delete"
  const [accountDone, setAccountDone] = useState(null);

  const pwdErrors = {
    current: pwdTouched.current && !required(pwd.current) ? "Requis" : null,
    next:
      pwdTouched.next && !isPasswordValid(pwd.next)
        ? "Le mot de passe ne respecte pas les exigences"
        : pwdTouched.next && pwd.next === pwd.current && pwd.next !== ""
          ? "Choisissez un mot de passe différent de l'ancien"
          : null,
    confirm:
      pwdTouched.confirm && pwd.confirm !== pwd.next
        ? "Les mots de passe ne correspondent pas"
        : null,
  };

  const submitPwd = (e) => {
    e.preventDefault();
    setPwdTouched({ current: true, next: true, confirm: true });
    if (
      !required(pwd.current) ||
      !isPasswordValid(pwd.next) ||
      pwd.next === pwd.current ||
      pwd.confirm !== pwd.next
    ) {
      return;
    }
    setPwdDone(true);
    setPwd(PWD_INITIAL);
    setPwdTouched({});
  };

  const toggleGrant = (grant, active) => {
    const next = {
      grants: { ...consent.grants, [grant.key]: active },
      history: [
        ...consent.history,
        {
          at: formatNow(),
          action: `Partage « ${grant.label} » ${active ? "activé" : "désactivé"}`,
        },
      ],
    };
    setConsent(next);
    patchProfileData({
      consentGrants: next.grants,
      consentHistory: next.history,
    });
  };

  const confirmAction = () => {
    setAccountDone(confirm);
    setConfirm(null);
  };

  return (
    <div className="dbp">
      <header className="dbp__head">
        <h1 className="dbp__title">Paramètres du compte</h1>
        <p className="dbp__sub">
          Gérez votre mot de passe, vos autorisations de partage et votre compte.
        </p>
      </header>

      <section className="db-block">
        <h2 className="db-block__title">
          <Lock size={15} aria-hidden="true" />
          {T.passwordTitle}
        </h2>
        <form className="db-form" onSubmit={submitPwd} noValidate>
          <PasswordField
            id="pwd-current"
            label="Mot de passe actuel"
            required
            value={pwd.current}
            onChange={(e) => setPwd({ ...pwd, current: e.target.value })}
            onBlur={() => setPwdTouched((t) => ({ ...t, current: true }))}
            error={pwdErrors.current}
            touched={pwdTouched.current}
            autoComplete="current-password"
          />
          <div>
            <PasswordField
              id="pwd-next"
              label="Nouveau mot de passe"
              required
              value={pwd.next}
              onChange={(e) => setPwd({ ...pwd, next: e.target.value })}
              onBlur={() => setPwdTouched((t) => ({ ...t, next: true }))}
              error={pwdErrors.next}
              touched={pwdTouched.next}
              autoComplete="new-password"
            />
            <PasswordRequirements value={pwd.next} />
          </div>
          <PasswordField
            id="pwd-confirm"
            label="Confirmer le nouveau mot de passe"
            required
            value={pwd.confirm}
            onChange={(e) => setPwd({ ...pwd, confirm: e.target.value })}
            onBlur={() => setPwdTouched((t) => ({ ...t, confirm: true }))}
            error={pwdErrors.confirm}
            touched={pwdTouched.confirm}
            autoComplete="new-password"
          />
          <div className="db-actions">
            <Button type="submit">Enregistrer le mot de passe</Button>
          </div>
        </form>
        {pwdDone && (
          <FormNotice variant="info" title="Démonstration">
            {T.passwordNote}
          </FormNotice>
        )}
      </section>

      <section className="db-block">
        <h2 className="db-block__title">
          <Lock size={15} aria-hidden="true" />
          {T.privacyTitle}
        </h2>
        <ConsentGrants
          grants={consent.grants}
          history={consent.history}
          onToggle={toggleGrant}
        />
      </section>

      <section className="db-block">
        <h2 className="db-block__title">
          <Power size={15} aria-hidden="true" />
          {T.accountTitle}
        </h2>
        <div className="db-account">
          <div className="db-account__item">
            <div>
              <p className="db-account__label">Se déconnecter</p>
              <p className="db-account__text">
                Fermer la session simulée sur cet appareil.
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                signOut();
                navigate(ROUTES.home);
              }}
            >
              <LogOut size={14} aria-hidden="true" />
              Déconnexion
            </Button>
          </div>
          <div className="db-account__item">
            <div>
              <p className="db-account__label">{T.deactivateLabel}</p>
              <p className="db-account__text">{T.deactivateText}</p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setConfirm("deactivate")}
            >
              <Power size={14} aria-hidden="true" />
              Désactiver
            </Button>
          </div>
          <div className="db-account__item db-account__item--danger">
            <div>
              <p className="db-account__label">{T.deleteLabel}</p>
              <p className="db-account__text">{T.deleteText}</p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              className="db-btn-danger"
              onClick={() => setConfirm("delete")}
            >
              <Trash2 size={14} aria-hidden="true" />
              Supprimer
            </Button>
          </div>
        </div>
        {accountDone && (
          <FormNotice variant="info" title="Démonstration">
            {T.confirmDemoNote}
          </FormNotice>
        )}
      </section>

      {confirm && (
        <Modal
          label={
            confirm === "deactivate"
              ? T.confirmDeactivateTitle
              : T.confirmDeleteTitle
          }
          onClose={() => setConfirm(null)}
        >
          <h2
            className={cn(
              "dbm__title",
              confirm === "delete" && "dbm__title--danger",
            )}
          >
            {confirm === "deactivate"
              ? T.confirmDeactivateTitle
              : T.confirmDeleteTitle}
          </h2>
          <p className="dbm__text">
            {confirm === "deactivate"
              ? T.confirmDeactivateText
              : T.confirmDeleteText}
          </p>
          <p className="dbm__note">{T.confirmDemoNote}</p>
          <div className="db-actions db-actions--split">
            <Button variant="secondary" onClick={() => setConfirm(null)}>
              Annuler
            </Button>
            <Button onClick={confirmAction}>Confirmer</Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
