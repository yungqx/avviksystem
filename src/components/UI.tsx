type StatProps = {
  label: string;
  value: number;
  note: string;
};

export function Stat({ label, value, note }: StatProps) {
  return (
    <div className="stat-card">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  );
}

type EmptyProps = {
  title: string;
  text: string;
  action: string;
  onClick: () => void;
};

export function Empty({ title, text, action, onClick }: EmptyProps) {
  return (
    <div className="empty-state">
      <div className="empty-icon">▤</div>
      <h3>{title}</h3>
      <p>{text}</p>
      <button className="button secondary" onClick={onClick}>
        {action}
      </button>
    </div>
  );
}

export function Severity({ value }: { value: string }) {
  const className =
    value === "Høy" ? "high" : value === "Middels" ? "medium" : "low";

  return <span className={`severity ${className}`}>{value}</span>;
}

export function Status({ value }: { value: string }) {
  const className =
    value === "Lukket" ? "closed" : value === "Pågår" ? "ongoing" : "new";

  return <span className={`status ${className}`}>{value}</span>;
}
