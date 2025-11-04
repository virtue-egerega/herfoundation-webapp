import React from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LucideIcon, Loader2 } from "lucide-react";
import { VariantProps } from "class-variance-authority";

interface CustomButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  icon?: LucideIcon;
  iconImage?: React.ReactNode;
  rounded?: "xs" | "sm" | "lg" | "full";
  iconPosition?: "left" | "right";
  loading?: boolean;
  loadingText?: string;
  fullWidth?: boolean;
  asChild?: boolean;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  children,
  icon: Icon,
  iconImage,
  iconPosition = "left",
  loading = false,
  loadingText,
  fullWidth = false,
  className,
  disabled,
  variant,
  size,
  asChild,
  ...props
}) => {
  const isDisabled = disabled || loading;
  const IconImage = iconImage;

  return (
    <Button
      className={cn(
        "transition-all duration-200",
        fullWidth && "w-full",
        className
      )}
      disabled={isDisabled}
      variant={variant}
      size={size}
      asChild={asChild}
      {...props}
    >
      {IconImage && iconPosition === "left" && IconImage}
      {Icon && iconPosition === "left" && <Icon className="mr-2 h-4 w-4" />}
      {loading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {loadingText || children}
        </>
      ) : (
        <span
          className="flex items-center flex-1 justify-center items-center"
          data-slot="button"
        >
          {children}
        </span>
      )}
      {IconImage && iconPosition === "right" && IconImage}
      {Icon && iconPosition === "right" && <Icon className="ml-2 h-4 w-4" />}
    </Button>
  );
};

export default CustomButton;
