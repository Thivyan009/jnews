interface StatsCardProps {
  label: string
  value: string | number
  change?: number
  trend?: "up" | "down"
}

export function StatsCard({ label, value, change, trend }: StatsCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-2">{label}</p>
      <div className="flex items-baseline gap-2">
        <p className="text-3xl font-bold text-foreground">{value}</p>
        {change !== undefined && (
          <span className={`text-sm font-medium ${trend === "up" ? "text-foreground" : "text-muted-foreground"}`}>
            {trend === "up" ? "+" : "-"} {Math.abs(change)}%
          </span>
        )}
      </div>
    </div>
  )
}
