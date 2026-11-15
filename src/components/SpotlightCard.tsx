import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const SpotlightCard: React.FC<CardProps> = ({
  children,
  className = "",
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden rounded-3xl bg-(--color-surface-raised)/50 hover:bg-(--color-surface-raised) transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  );
};
