import type { ButtonTypes } from "./AppButton.types";

import "./AppButton.scss";

export const AppButton = ({
  children,
  type = "normal",
  className,
  active = false,
  disabled = false,
  onClick,
}: {
  children: React.ReactNode;
  type?: ButtonTypes;
  className?: string;
  active?: boolean;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}) => {
  const classes = [
    "btn",
    type === "submit" ? "primary" : type,
    active && "active",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      disabled={disabled}
      className={classes}
      onClick={onClick}
      type={type === "submit" ? "submit" : "button"}
    >
      {children}
    </button>
  );
};
