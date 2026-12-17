import { ProfileIconSvg } from "../../SVG";

type AvatarProps = {
  src?: string | null;
  alt: string;
  className?: string;
  mouseEnter?: () => void;
  mouseLeave?: () => void;
};

export default function Avatar({
  src,
  alt = "Profile",
  className = "size-8",
  mouseEnter,
  mouseLeave,
}: AvatarProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        onMouseEnter={mouseEnter}
        onMouseLeave={mouseLeave}
        className={`${className} rounded-full object-cover`}
      />
    );
  }

  return (
    <div
      className={`${className} flex items-center justify-center rounded-full bg-gray-200 text-gray-500`}
      role="img"
      aria-label={alt}
      onMouseEnter={mouseEnter}
      onMouseLeave={mouseLeave}
    >
      <ProfileIconSvg className="size-3/5" />
    </div>
  );
}
