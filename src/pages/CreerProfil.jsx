import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Eye } from "lucide-react";
import Logo from "../components/common/Logo";
import Button from "../components/common/Button";
import FormNotice from "../components/form/FormNotice";
import WizardSidebar from "../components/onboarding/WizardSidebar";
import ProfilePreview from "../components/onboarding/ProfilePreview";
import StepIdentite from "../components/onboarding/steps/StepIdentite";
import StepSituation from "../components/onboarding/steps/StepSituation";
import StepParcours from "../components/onboarding/steps/StepParcours";
import StepMobilite from "../components/onboarding/steps/StepMobilite";
import StepPresentation from "../components/onboarding/steps/StepPresentation";
import StepPublication from "../components/onboarding/steps/StepPublication";
import { COMPLETION_TEXT, ONBOARDING_STEPS } from "../data/onboardingContent";
import { ROUTES } from "../routes/routes";
import { validateStep } from "../utils/profileValidation";
import { cn } from "../utils/cn";

const DRAFT_KEY = "rela.profileDraft";

const INITIAL_DATA = {
  birthDate: "",
  sexe: "",
  nationalite: "",
  paysResidence: "",
  ville: "",
  situationMatrimoniale: "",
  enfants: "",
  situationDescription: "",
  recherche: "",
  vision: "",
  niveauEtudes: "",
  domaineFormation: "",
  diplomes: [],
  situationPro: "",
  profession: "",
  domaineActivite: "",
  experiences: [],
  langues: [{ langue: "", niveau: "" }],
  destinations: [],
  mobiliteType: "",
  mobiliteProgress: "",
  mobiliteDescription: "",
  displayName: "",
  presentation: "",
  interets: [],
  valeurs: [],
  attentes: "",
  relationType: "",
  photo: null,
  consentPublish: false,
  consentShare: false,
};

const STEP_COMPONENTS = [
  StepIdentite,
  StepSituation,
  StepParcours,
  StepMobilite,
  StepPresentation,
  StepPublication,
];

function loadDraft() {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return {
      data: { ...INITIAL_DATA, ...parsed.data },
      step: Math.min(Math.max(parsed.step ?? 0, 0), STEP_COMPONENTS.length - 1),
    };
  } catch {
    return null;
  }
}

export default function CreerProfil() {
  const [draft] = useState(loadDraft);
  const [step, setStep] = useState(draft?.step ?? 0);
  const [maxStep, setMaxStep] = useState(draft?.step ?? 0);
  const [data, setData] = useState(draft?.data ?? INITIAL_DATA);
  const [touched, setTouched] = useState({});
  const [previewOpen, setPreviewOpen] = useState(false);
  const [finished, setFinished] = useState(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ data, step }));
    } catch {
      // Brouillon non persisté (quota) — le parcours continue en mémoire.
    }
  }, [data, step]);

  const update = (field, value) =>
    setData((d) => ({ ...d, [field]: value }));

  const touch = (name) => setTouched((t) => ({ ...t, [name]: true }));

  const meta = ONBOARDING_STEPS[step];
  const CurrentStep = STEP_COMPONENTS[step];
  const errors = validateStep(step, data);
  const isLast = step === STEP_COMPONENTS.length - 1;
  const progress = Math.round(((step + 1) / STEP_COMPONENTS.length) * 100);

  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  const goNext = () => {
    if (isLast) {
      setFinished({ published: data.consentPublish });
      scrollTop();
      return;
    }
    const errs = validateStep(step, data);
    if (Object.keys(errs).length > 0) {
      setTouched((t) => ({
        ...t,
        ...Object.fromEntries(Object.keys(errs).map((k) => [k, true])),
      }));
      return;
    }
    const next = step + 1;
    setStep(next);
    setMaxStep((m) => Math.max(m, next));
    scrollTop();
  };

  const goTo = (index) => {
    setStep(index);
    scrollTop();
  };

  const goBack = () => {
    if (step > 0) {
      setStep(step - 1);
      scrollTop();
    }
  };

  return (
    <div className="ob">
      <header className="ob-topbar">
        <div className="container ob-topbar__inner">
          <Logo />
          <div className="ob-topbar__meta">
            <span className="ob-topbar__step-label">
              Étape {step + 1} sur {STEP_COMPONENTS.length}
            </span>
            <span
              className="ob-progress"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progression"
            >
              <span style={{ width: `${progress}%` }} />
            </span>
          </div>
          <span className="ob-saved">
            <CheckCircle2 size={14} aria-hidden="true" />
            Brouillon enregistré
          </span>
          <Link to={ROUTES.home} className="ob-quit">
            Quitter
          </Link>
        </div>
        <span
          className="ob-mobilebar"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progression"
          aria-hidden="true"
        >
          <span style={{ width: `${progress}%` }} />
        </span>
      </header>

      {finished ? (
        <main className="ob-done">
          <FormNotice
            variant="success"
            title={
              finished.published
                ? COMPLETION_TEXT.publishedTitle
                : COMPLETION_TEXT.draftTitle
            }
          >
            {finished.published
              ? COMPLETION_TEXT.publishedText
              : COMPLETION_TEXT.draftText}
          </FormNotice>
          <div className="ob-done__actions">
            <Button onClick={() => setPreviewOpen(true)}>
              <Eye size={16} aria-hidden="true" />
              Voir l'aperçu du profil
            </Button>
            <Button variant="secondary" onClick={() => setFinished(null)}>
              Reprendre l'édition
            </Button>
            <Button variant="ghost" to={ROUTES.home}>
              Retour à l'accueil
            </Button>
          </div>
        </main>
      ) : (
        <div className="ob-body">
          <WizardSidebar
            steps={ONBOARDING_STEPS}
            current={step}
            maxReached={maxStep}
            onSelect={goTo}
          />

          <main className="ob-main">
            <div className="ob-stephead">
              <h1>{meta.heading}</h1>
              <p>{meta.sub}</p>
            </div>

            <CurrentStep
              key={step}
              data={data}
              update={update}
              touch={touch}
              errors={errors}
              touched={touched}
              onPreview={() => setPreviewOpen(true)}
            />

            <nav className={cn("ob-nav", step === 0 && "ob-nav--first")}>
              {step > 0 && (
                <Button variant="secondary" onClick={goBack}>
                  <ArrowLeft size={16} aria-hidden="true" />
                  Précédent
                </Button>
              )}
              <Button onClick={goNext}>
                {isLast
                  ? data.consentPublish
                    ? "Publier mon profil"
                    : "Enregistrer en brouillon"
                  : "Continuer"}
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </nav>
          </main>
        </div>
      )}

      {previewOpen && (
        <ProfilePreview data={data} onClose={() => setPreviewOpen(false)} />
      )}
    </div>
  );
}
