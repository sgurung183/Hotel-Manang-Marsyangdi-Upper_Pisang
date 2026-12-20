export function PlaceholderImage({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`placeholder-frame ${className ?? ""}`} role="img" aria-label={label}>
      {children}
      <span className="image-placeholder">{label}</span>
    </div>
  );
}

export function Unconfirmed({ value }: { value: string | null }) {
  if (!value) {
    return <span className="unconfirmed">To be confirmed</span>;
  }

  return <>{value}</>;
}
