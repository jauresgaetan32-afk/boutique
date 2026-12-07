interface BadgeProps {
  variant: 'success' | 'danger' | 'warning' | 'info';
  children: string;
}

export default function Badge({ variant, children }: BadgeProps) {
  const styles = {
    success: "bg-green-100 text-success",
    danger: "bg-red-100 text-danger",
    warning: "bg-amber-100 text-action",
    info: "bg-teal-100 text-boutiko",
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[variant]}`}>
      {children}
    </span>
  );
}