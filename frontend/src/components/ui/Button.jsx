import React from "react";
import { cn } from "../../lib/utils";
import { Loader2 } from "lucide-react";

export const Button = React.forwardRef(({
  className,
  variant = "primary",
  size = "md",
  isLoading = false,
  isDisabled = false,
  isError = false,
  children,
  ...props
}, ref) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-fast rounded-brand-sm focus-ring disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] select-none";
  
  const variants = {
    primary: "bg-brand-textPrimary text-brand-textTertiary hover:bg-brand-textSecondary shadow-brand-1",
    secondary: "bg-brand-surfaceStrong text-brand-textPrimary hover:bg-[#e2ead4]",
    outline: "border-2 border-brand-borderDefault text-brand-textPrimary hover:bg-brand-surfaceStrong",
    error: "bg-red-500 text-white hover:bg-red-600",
    ghost: "bg-transparent text-brand-textPrimary hover:bg-brand-surfaceStrong"
  };

  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-12 px-6 text-base",
    lg: "h-14 px-8 text-lg",
  };

  const currentVariant = isError ? "error" : variant;

  return (
    <button
      ref={ref}
      disabled={isDisabled || isLoading}
      className={cn(baseStyles, variants[currentVariant], sizes[size], className)}
      aria-disabled={isDisabled || isLoading}
      {...props}
    >
      {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
      {children}
    </button>
  );
});

Button.displayName = "Button";
