export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="empty-state">
      {Icon && (
        <div className="empty-icon" aria-hidden="true">
          <Icon size={32} />
        </div>
      )}
      <h3 className="empty-title">{title}</h3>
      {description && <p className="empty-text">{description}</p>}
      {action && <div className="empty-actions">{action}</div>}
    </div>
  );
}
