import { ReactNode } from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { CheckCircle2, AlertCircle, Info, Loader2 } from "lucide-react";
import { cn } from "../ui/utils";

// ========================================
// DESIGN CONSTANTS
// ========================================
const COLORS = {
  gold: "#C9A84C",
  success: "#22c55e",
  error: "#ef4444",
  info: "#3b82f6",
};

const FONTS = {
  sans: "var(--font-sans)",
  serif: "var(--font-serif)",
};

// ========================================
// FORM STATUS TYPES
// ========================================
type FormStatus = "idle" | "loading" | "success" | "error";

// ========================================
// FORM WRAPPER COMPONENT
// ========================================
interface FormWrapperProps {
  children: ReactNode;
  status: FormStatus;
  successMessage?: string;
  errorMessage?: string;
  loadingMessage?: string;
  onReset?: () => void;
  className?: string;
}

export function FormWrapper({
  children,
  status,
  successMessage = "Naipasa ang iyong porma!",
  errorMessage = "May maling nangyari. Pakisubok muli.",
  loadingMessage = "Nagse-send...",
  onReset,
  className,
}: FormWrapperProps) {
  if (status === "loading") {
    return (
      <Card className={cn("border-none shadow-md", className)}>
        <CardContent className="p-8 text-center">
          <Loader2 className="w-12 h-12 mx-auto mb-4 animate-spin" style={{ color: COLORS.gold }} />
          <p className="text-lg" style={{ fontFamily: FONTS.sans, color: COLORS.gold }}>
            {loadingMessage}
          </p>
        </CardContent>
      </Card>
    );
  }

  if (status === "success") {
    return (
      <Card className={cn("border-none shadow-md", className)}>
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: `${COLORS.success}20` }}>
            <CheckCircle2 className="w-10 h-10" style={{ color: COLORS.success }} />
          </div>
          <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: FONTS.serif }}>
            Tagumpay!
          </h3>
          <p className="mb-6" style={{ fontFamily: FONTS.sans, color: "#717182" }}>
            {successMessage}
          </p>
          {onReset && (
            <Button
              onClick={onReset}
              variant="outline"
              style={{ borderColor: COLORS.gold, color: COLORS.gold, fontFamily: FONTS.sans }}
            >
              Magpadala ng Iba
            </Button>
          )}
        </CardContent>
      </Card>
    );
  }

  if (status === "error") {
    return (
      <Card className={cn("border-none shadow-md border-l-4 border-l-red-500", className)}>
        <CardContent className="p-8">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: `${COLORS.error}15` }}>
              <AlertCircle className="w-6 h-6" style={{ color: COLORS.error }} />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: FONTS.serif }}>
                Nabigo
              </h3>
              <p className="mb-4" style={{ fontFamily: FONTS.sans, color: "#717182" }}>
                {errorMessage}
              </p>
              <div className="flex gap-3">
                <Button
                  onClick={onReset}
                  variant="outline"
                  style={{ borderColor: COLORS.gold, color: COLORS.gold, fontFamily: FONTS.sans }}
                >
                  Subukan Muli
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return <>{children}</>;
}

// ========================================
// FORM FIELD WRAPPER
// ========================================
interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function FormField({ label, required, error, description, children, className }: FormFieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <label className="text-sm font-medium flex items-center gap-1" style={{ fontFamily: FONTS.sans, color: "#1C1C1E" }}>
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {description && (
        <p className="text-xs" style={{ fontFamily: FONTS.sans, color: "#717182" }}>
          {description}
        </p>
      )}
      {error && (
        <p className="text-xs flex items-center gap-1" style={{ fontFamily: FONTS.sans, color: COLORS.error }}>
          <AlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
    </div>
  );
}

// ========================================
// ALERT BANNER COMPONENT
// ========================================
interface AlertBannerProps {
  type?: "info" | "success" | "warning" | "error";
  title?: string;
  message: string;
  onClose?: () => void;
  className?: string;
}

export function AlertBanner({
  type = "info",
  title,
  message,
  onClose,
  className,
}: AlertBannerProps) {
  const typeStyles = {
    info: {
      bg: `${COLORS.info}10`,
      border: `${COLORS.info}30`,
      color: COLORS.info,
      icon: Info,
    },
    success: {
      bg: `${COLORS.success}10`,
      border: `${COLORS.success}30`,
      color: COLORS.success,
      icon: CheckCircle2,
    },
    warning: {
      bg: `${COLORS.gold}10`,
      border: `${COLORS.gold}30`,
      color: COLORS.gold,
      icon: AlertCircle,
    },
    error: {
      bg: `${COLORS.error}10`,
      border: `${COLORS.error}30`,
      color: COLORS.error,
      icon: AlertCircle,
    },
  };

  const styles = typeStyles[type];
  const Icon = styles.icon;

  return (
    <div
      className={cn(
        "flex items-start gap-3 p-4 rounded-lg border",
        className
      )}
      style={{
        backgroundColor: styles.bg,
        borderColor: styles.border,
      }}
    >
      <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: styles.color }} />
      <div className="flex-1">
        {title && (
          <h4 className="font-semibold mb-1" style={{ fontFamily: FONTS.sans, color: styles.color }}>
            {title}
          </h4>
        )}
        <p style={{ fontFamily: FONTS.sans, color: "#1C1C1E" }}>{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 p-1 rounded hover:bg-black/5 transition-colors"
          aria-label="Close alert"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}

// ========================================
// PROGRESS INDICATOR
// ========================================
interface ProgressIndicatorProps {
  steps: { title: string; description?: string }[];
  currentStep: number;
  className?: string;
}

export function ProgressIndicator({ steps, currentStep, className }: ProgressIndicatorProps) {
  return (
    <div className={cn("w-full", className)}>
      {/* Progress Bar */}
      <div className="relative h-1 bg-gray-200 rounded-full mb-4">
        <div
          className="absolute top-0 left-0 h-full bg-[#C9A84C] rounded-full transition-all duration-500"
          style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
        />
      </div>

      {/* Step Labels */}
      <div className="flex justify-between">
        {steps.map((step, index) => (
          <div
            key={index}
            className={cn(
              "flex flex-col items-center",
              index <= currentStep ? "text-[#C9A84C]" : "text-[#717182]"
            )}
          >
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium mb-2 transition-colors",
                index <= currentStep ? "bg-[#C9A84C] text-white" : "bg-gray-200"
              )}
              style={{ fontFamily: FONTS.sans }}
            >
              {index + 1}
            </div>
            <div className="text-xs text-center" style={{ fontFamily: FONTS.sans }}>
              <div className="font-medium">{step.title}</div>
              {step.description && (
                <div className="text-[#717182]">{step.description}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ========================================
// SUBMIT BUTTON WITH LOADING STATE
// ========================================
interface SubmitButtonProps {
  isSubmitting: boolean;
  loadingText?: string;
  children: ReactNode;
  className?: string;
}

export function SubmitButton({ isSubmitting, loadingText = "Nagse-send...", children, className }: SubmitButtonProps) {
  return (
    <Button
      type="submit"
      disabled={isSubmitting}
      className={cn("w-full", className)}
      style={{
        backgroundColor: isSubmitting ? "#717182" : COLORS.gold,
        color: "white",
        fontFamily: FONTS.sans,
      }}
    >
      {isSubmitting ? (
        <span className="flex items-center justify-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" />
          {loadingText}
        </span>
      ) : (
        children
      )}
    </Button>
  );
}
