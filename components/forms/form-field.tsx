"use client";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { AlertCircleIcon } from "lucide-react";

interface FormFieldProps {
  label: string;
  id: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  textarea?: boolean;
  onChange?: (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  error?: string | string[] | undefined;
  helperText?: string;
  defaultValue?: string;
}

export const FormField = ({
  label,
  id,
  name,
  placeholder,
  required,
  onChange,
  error,
  helperText,
  textarea,
  defaultValue,
}: FormFieldProps) => {
  const errorMessage = Array.isArray(error) ? error.join(", ") : error;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <Label
          htmlFor={id}
          className="text-xs font-semibold text-foreground tracking-wide flex items-center gap-1"
        >
          {label}
          {required && <span className="text-destructive">*</span>}
        </Label>
      </div>

      {textarea ? (
        <textarea
          id={id}
          name={name}
          placeholder={placeholder}
          required={required}
          defaultValue={defaultValue}
          onChange={onChange as (event: React.ChangeEvent<HTMLTextAreaElement>) => void}
          rows={4}
          className={cn(
            "w-full rounded-xl border border-input bg-surface/40 px-3.5 py-2.5 text-sm transition-all duration-150 outline-none",
            "placeholder:text-muted-foreground/60 text-foreground",
            "focus:border-primary focus:bg-background focus:ring-3 focus:ring-primary/10",
            errorMessage && "border-destructive focus:border-destructive focus:ring-destructive/10"
          )}
        />
      ) : (
        <input
          type="text"
          id={id}
          name={name}
          placeholder={placeholder}
          required={required}
          defaultValue={defaultValue}
          onChange={onChange as (event: React.ChangeEvent<HTMLInputElement>) => void}
          className={cn(
            "w-full h-10 rounded-xl border border-input bg-surface/40 px-3.5 text-sm transition-all duration-150 outline-none",
            "placeholder:text-muted-foreground/60 text-foreground",
            "focus:border-primary focus:bg-background focus:ring-3 focus:ring-primary/10",
            errorMessage && "border-destructive focus:border-destructive focus:ring-destructive/10"
          )}
        />
      )}

      {helperText && !errorMessage && (
        <p className="text-[12px] text-muted-foreground leading-normal pl-0.5">
          {helperText}
        </p>
      )}

      {errorMessage && (
        <div className="flex items-center gap-1.5 text-xs text-destructive font-medium pl-0.5 animate-fade-in">
          <AlertCircleIcon className="size-3.5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
};
