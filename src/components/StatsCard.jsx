export default function StatsCard({ label, value, icon: Icon, color = 'blue', meta, metaTone = 'neutral' }) {
  return (
    <div className="stat-card">
      <div className="stat-main">
        <p className="stat-label">{label}</p>
        <p className="stat-value">{value}</p>
        {meta && <p className={`stat-meta ${metaTone}`}>{meta}</p>}
      </div>
      {Icon && (
        <div className={`stat-icon ${color}`} aria-hidden="true">
          <Icon size={24} />
        </div>
      )}
    </div>
  );
}
