import React from "react";

export type ActionButtonVariant = "primary" | "secondary" | "ghost";
export type ActionButtonSize = "sm" | "md";

type ActionButtonOwnProps = {
  children?: React.ReactNode;
  className?: string;
  variant?: ActionButtonVariant;
  size?: ActionButtonSize;
};

export type ActionButtonProps<T extends React.ElementType = "button"> =
  ActionButtonOwnProps & {
    as?: T;
  } & Omit<React.ComponentPropsWithoutRef<T>, keyof ActionButtonOwnProps | "as">;

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium leading-tight no-underline transition-colors duration-150 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.99]";

const VARIANTS: Record<ActionButtonVariant, string> = {
  primary:
    "bg-(--color-primary-bg) text-(--color-primary-fg) hover:bg-(--color-primary-hover) font-semibold",
  secondary:
    "bg-(--color-surface) text-(--color-fg) border border-(--color-hairline-strong) hover:bg-(--color-surface-raised)",
  ghost:
    "bg-transparent text-(--color-muted) border border-(--color-hairline) hover:text-(--color-fg) hover:bg-(--color-chip)",
};

const SIZES: Record<ActionButtonSize, string> = {
  sm: "min-h-[40px] px-4 py-2 text-xs",
  md: "min-h-[44px] px-5 py-2.5 text-sm",
};

export const ActionButton = <T extends React.ElementType = "button">({
  as,
  children,
  className = "",
  variant = "primary",
  size = "md",
  ...rest
}: ActionButtonProps<T>) => {
  const tag = as || "button";
  const Component = tag as React.ElementType;

  return (
    <Component
      className={`${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`.trim()}
      {...(tag === "button" &&
      (rest as { type?: string }).type === undefined
        ? { type: "button" }
        : null)}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default ActionButton;
