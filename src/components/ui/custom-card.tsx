import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface CustomCardProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  icon?: LucideIcon;
  iconColor?: string;
  className?: string;
  headerClassName?: string;
  contentClassName?: string;
  footerClassName?: string;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

const CustomCard: React.FC<CustomCardProps> = ({
  title,
  description,
  children,
  footer,
  icon: Icon,
  iconColor = 'text-primary',
  className,
  headerClassName,
  contentClassName,
  footerClassName,
  variant = 'default',
  size = 'md',
}) => {
  const sizeClasses = {
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  };

  const variantClasses = {
    default: 'bg-card border',
    outline: 'border-2 bg-transparent',
    ghost: 'border-0 bg-transparent shadow-none',
  };

  return (
    <Card className={cn(
      variantClasses[variant],
      'transition-all duration-200 hover:shadow-md',
      className
    )}>
      {(title || description || Icon) && (
        <CardHeader className={cn(sizeClasses[size], headerClassName)}>
          <div className="flex items-center gap-3">
            {Icon && (
              <div className={cn('p-2 rounded-lg bg-primary/10', iconColor)}>
                <Icon className="h-5 w-5" />
              </div>
            )}
            <div className="flex-1">
              {title && (
                <CardTitle className="text-lg font-semibold">{title}</CardTitle>
              )}
              {description && (
                <CardDescription className="text-sm text-muted-foreground mt-1">
                  {description}
                </CardDescription>
              )}
            </div>
          </div>
        </CardHeader>
      )}
      
      {children && (
        <CardContent className={cn(
          !title && !description && !Icon ? sizeClasses[size] : 'px-4 pb-4',
          contentClassName
        )}>
          {children}
        </CardContent>
      )}
      
      {footer && (
        <CardFooter className={cn(sizeClasses[size], 'pt-0', footerClassName)}>
          {footer}
        </CardFooter>
      )}
    </Card>
  );
};

export default CustomCard;
