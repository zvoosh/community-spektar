export const Modal = ({
  children,
  footer,
  title,
  size = "sm",
  close,
  dependency,
}: {
  children: React.ReactNode;
  footer?: () => React.ReactNode;
  title: string;
  size: "sm" | "md" | "lg" | "fit";
  dependency: boolean;
  close: () => void;
}) => {
  const handleSize = () => {
    if (size === "sm") return "w-sm";
    if (size === "md") return "w-md";
    if (size === "lg") return "w-lg";
    if (size === "fit") return "w-fit";
  };

  return (
    <div className={`${dependency === false ? "hidden" : ""}`}>
      <div
        className="bg-gray-400/40 top-0 backdrop-blur-sm w-full h-full absolute left-0 z-55"
        onClick={close}
      />
      <div
        className={`bg-white space-y-3 ${handleSize()} absolute left-1/2 -translate-x-1/2 top-[40%] z-99 p-5 pb-0 rounded-2xl translate-y-[-40%]`}
      >
        <div className="flex justify-between">
          <h4 className="text-xl font-semibold">{title}</h4>
          <span
            className="text-xl font-semibold select-none cursor-pointer"
            onClick={close}
          >
            X
          </span>
        </div>
        <div>{children}</div>
        <div>{footer && footer()}</div>
      </div>
    </div>
  );
};
