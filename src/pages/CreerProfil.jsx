import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import Logo from "../components/common/Logo";
import Button from "../components/common/Button";
import WizardSidebar from "../components/onboarding/WizardSidebar";
import ProfilePreview from "../components/onboarding/ProfilePreview";
import StepGenerales from "../components/onboarding/steps/StepGenerales";
import StepFormation from "../components/onboarding/steps/StepFormation";
import StepProfessionnel from "../components/onboarding/steps/StepProfessionnel";
import StepLangues from "../components/onboarding/steps/StepLangues";
import StepProjet from "../components/onboarding/steps/StepProjet";
import StepPresentation from "../components/onboarding/steps/StepPresentation";
import StepConfidentialite from "../components/onboarding/steps/StepConfidentialite";
import { ONBOARDING_STEPS } from "../data/onboardingContent";
import { ROUTES } from "../routes/routes";
import { firstIncompleteStep, profileEntryStep, validateStep } from "../utils/profileValidation";
import { loadProfileDraft, saveProfileDraft } from "../utils/profileStore";
import { cn } from "../utils/cn";

const INITIAL_DATA = {
  pseudo: "",
  birthDate: "",
  sexe: "",
  paysResidence: "",
  ville: "",
  situationMatrimoniale: "",
  typeRequerant: "",
  niveauEtudes: "",
  domaineFormation: "",
  diplomes: [],
  domaineProfessionnel: "",
  experiences: [],
  niveauFrancais: "",
  niveauAnglais: "",
  tcf: "",
  tef: "",
  ielts: "",
  province: "",
  avancement: "",
  projetDescription: "",
  crs: "",
  presentation: "",
  relationTypes: [],
  centresInteret: [],
  competences: [],
  objectifs: "",
};

const STEP_COMPONENTS = [
  StepGenerales,
  StepFormation,
  StepProfessionnel,
  StepLangues,
  StepProjet,
  StepPresentation,
  StepConfidentialite,
];

function loadDraft() {
  try {
    const parsed = loadProfileDraft();
    if (!parsed) return null;
    return {
      data: { ...INITIAL_DATA, ...parsed.data },
      step: Math.min(Math.max(parsed.step ?? 0, 0), STEP_COMPONENTS.length - 1),
    };
  } catch {
    return null;
  }
}

export default function CreerProfil() {
  const navigate = useNavigate();
  const [search] = useSearchParams();
  const [draft] = useState(loadDraft);
  const [initialStep] = useState(() => {
    const requiredStep = profileEntryStep(draft?.data);
    if (requiredStep !== null) return requiredStep;
    const requested = Number(search.get("etape"));
    return search.has("etape") && Number.isInteger(requested) && requested >= 0 && requested < STEP_COMPONENTS.length ? requested : draft?.step ?? 0;
  });
  const [step, setStep] = useState(initialStep);
  const [maxStep, setMaxStep] = useState(initialStep);
  const [data, setData] = useState(draft?.data ?? INITIAL_DATA);
  const [touched, setTouched] = useState({});
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    try {
      saveProfileDraft(data, step);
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
      const missingStep = firstIncompleteStep(data);
      if (missingStep !== null) {
        setStep(missingStep);
        setTouched(Object.fromEntries(Object.keys(validateStep(missingStep, data)).map((key) => [key, true])));
        scrollTop();
        return;
      }
      saveProfileDraft({ ...data, finalizedAt: new Date().toISOString() }, step);
      navigate(ROUTES.profiles, { replace: true });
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
          <Link to={ROUTES.dashboardSettings} className="ob-quit">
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
                {isLast ? "Enregistrer mon profil" : "Continuer"}
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </nav>
          </main>
        </div>

      {previewOpen && (
        <ProfilePreview data={data} onClose={() => setPreviewOpen(false)} />
      )}
    </div>
  );
}
