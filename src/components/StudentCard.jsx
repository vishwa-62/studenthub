import { ArrowDownRight, ArrowUpRight, Users } from 'lucide-react';

export default function StudentCard({ title, value, note, icon: Icon = Users, tone = 'blue', trend }) {
  return <article className="stat-card">
    <div className="stat-card-top"><span>{title}</span><span className={`stat-icon ${tone}`}><Icon size={19} /></span></div>
    <div className="stat-value">{value}</div>
    <div className="stat-note">{trend !== undefined ? <span className={`trend ${trend >= 0 ? 'positive' : 'negative'}`}>{trend >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{Math.abs(trend)}%</span> : null}<span>{note}</span></div>
  </article>;
}
