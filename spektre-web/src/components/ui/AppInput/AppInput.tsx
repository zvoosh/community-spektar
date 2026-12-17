import type { HTMLInputTypeAttribute } from "react";

import "./AppInput.scss";

export const AppInput = ({
  register,
  type = "text",
  className = "",
}: {
  register: () => any;
  type?: HTMLInputTypeAttribute | "textarea";
  className?: string;
}) => {
  const handleClasses = () => {
    if (className.length > 0) return `${className} input`;
    return "input";
  };

  if (type === "textarea") {
    return <textarea className={handleClasses()} {...register()} rows={4} />;
  } else {
    return <input className={handleClasses()} {...register()} type={type} />;
  }
};
