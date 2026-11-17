import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  FileText,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";
import MiniBarChart from "../../components/admin/MiniBarChart";
import { useAdmin } from "../../context/AdminContext";
import { ADMIN_SERIES } from "../../data/adminData";
import { formatDateTime } from "../../utils/format";
import { cn } from "../../utils/cn";

const PERIODS = [
  { id: "7", label: "7 jours" },
  { id: "30", label: "30 jours" },
  { id: "90", label: "90 jours" },
];

function Kpi({ icon: Icon, label, value, tone }) {
  return (
    <div className={cn("kpi", tone && `kpi--${tone}`)}>
      <span className="kpi__icon">
        <Icon size={16} aria-hidden="true" />
      </span>
      <span className="kpi__value">{value}</span>
      <span className="kpi__label">{label}</span>
    </div>
  );
}

export default function AdminVueEnsemble() {
  const { members, requests, transactions, reports, activity } = useAdmin();
  const [period, setPeriod] = useState("30");

  const kpis = {
    members: members.length,
    profilesVisible: members.filter((m) => m.profileStatus === "visible").length,
    profilesPending: members.filter((m) => m.profileStatus === "en_attente").length,
    requests: requests.length,
    paid: transactions.filter((t) => t.status === "confirme").length,
    pending: transactions.filter((t) => t.status === "en_attente").length,
    failed: transactions.filter((t) => t.status === "echoue").length,
    reportsToProcess: reports.filter((r) => ["nouveau", "en_cours"].includes(r.status)).length,
  };

  const series = ADMIN_SERIES[period];

  return (
    <div className="admp">
      <header className="admp__head">
        <h1 className="admp__title">Vue d'ensemble</h1>
        <p className="admp__sub">
          Indicateurs calculés sur les données locales de démonstration.
        </p>
      </header>

      <div className="kpi-grid">
        <Kpi icon={Users} label="Membres inscrits" value={kpis.members} />
        <Kpi icon={UserCheck} label="Profils actifs" value={kpis.profilesVisible} />
        <Kpi icon={UserCheck} label="En attente de modération" value={kpis.profilesPending} tone="warn" />
        <Kpi icon={FileText} label="Demandes de coordonnées" value={kpis.requests} />
        <Kpi icon={Wallet} label="Paiements confirmés" value={kpis.paid} tone="success" />
        <Kpi icon={Wallet} label="Paiements en attente" value={kpis.pending} />
        <Kpi icon={Wallet} label="Paiements échoués" value={kpis.failed} tone="danger" />
        <Kpi icon={AlertTriangle} label="Signalements à traiter" value={kpis.reportsToProcess} tone="brand" />
      </div>

      <section className="ablock">
        <div className="ablock__head">
          <h2 className="ablock__title">Suivi de l'activité</h2>
          <div className="aperiod" role="group" aria-label="Période">
            {PERIODS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={cn("aperiod__btn", period === p.id && "aperiod__btn--on")}
                onClick={() => setPeriod(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div className="charts">
          <MiniBarChart title="Inscriptions" data={series} dataKey="inscriptions" />
          <MiniBarChart title="Demandes de coordonnées" data={series} dataKey="demandes" />
          <MiniBarChart title="Paiements confirmés" data={series} dataKey="paiements" />
        </div>
      </section>

      <section className="ablock">
        <div className="ablock__head">
          <h2 className="ablock__title">
            <Activity size={15} aria-hidden="true" />
            Dernières actions administratives
          </h2>
        </div>
        <ul className="admlist">
          {activity.slice(0, 5).map((a) => (
            <li key={a.id}>
              <div>
                <p className="admlist__title">
                  {a.action} — <span>{a.target}</span>
                </p>
                <p className="admlist__at">
                  {a.admin} · {formatDateTime(a.at)}
                  {a.reason ? ` · ${a.reason}` : ""}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
