import "./AppLoader.scss";

export const AppLoader = ({
  size = 14,
  className = "",
}: {
  size?: number;
  className?: string;
}) => {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={`loader ${className}`}
      style={{ width: size, height: size }}
    />
  );
};
