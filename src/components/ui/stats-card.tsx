import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { LucideIcon, TrendingUp, TrendingDown, CheckCircle, Clock, Info } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: LucideIcon;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  variant?: 'default' | 'success' | 'warning' | 'info';
  className?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendValue,
  variant = 'default',
  className,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return {
          iconBg: 'bg-green-100',
          iconColor: 'text-green-600',
          defaultIcon: CheckCircle
        };
      case 'warning':
        return {
          iconBg: 'bg-yellow-100',
          iconColor: 'text-yellow-600',
          defaultIcon: Clock
        };
      case 'info':
        return {
          iconBg: 'bg-blue-100',
          iconColor: 'text-blue-600',
          defaultIcon: Info
        };
      default:
        return {
          iconBg: 'bg-primary/10',
          iconColor: 'text-primary',
          defaultIcon: Icon
        };
    }
  };

  const variantStyles = getVariantStyles();
  const DisplayIcon = Icon || variantStyles.defaultIcon;

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-3 h-3 text-green-600" />;
      case 'down':
        return <TrendingDown className="w-3 h-3 text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <Card className={cn("transition-all duration-200 hover:shadow-md", className)}>
      <CardContent className="">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2 justify-between">
              <p className="text-sm font-medium text-muted-foreground">{title}</p>
              {DisplayIcon && (
                  <DisplayIcon className={cn('w-4 h-4')} />
              )}
            </div>
            
            <div className="space-y-1">
              <p className="text-2xl font-bold text-foreground">{value}</p>
              
              {(subtitle || trendValue) && (
                <div className="flex items-center gap-2">
                  {trendValue && (
                    <div className="flex items-center gap-1">
                      {getTrendIcon()}
                      <span className={cn(
                        "text-xs font-medium",
                        trend === 'up' && "text-green-600",
                        trend === 'down' && "text-red-600",
                        trend === 'neutral' && "text-muted-foreground"
                      )}>
                        {trendValue}
                      </span>
                    </div>
                  )}
                  {subtitle && (
                    <p className="text-xs text-muted-foreground">{subtitle}</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
