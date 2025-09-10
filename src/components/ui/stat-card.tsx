import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface StatCardProps {
  value: string
  label: string
  className?: string
}

export function StatCard({ value, label, className }: StatCardProps) {
  return (
    <Card className={cn("text-center p-6 bg-white shadow-sm", className)}>
      <CardContent className="p-0">
        <div className="text-4xl font-bold text-primary mb-2">
          {value}
        </div>
        <div className="text-sm text-muted-foreground font-medium">
          {label}
        </div>
      </CardContent>
    </Card>
  )
}
