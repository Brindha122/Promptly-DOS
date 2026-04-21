import logoImage from "../logo.jpeg";

const Logo = ({ size = "default" }: { size?: "small" | "default" | "large" }) => {
  const sizeClasses = {
    small: "text-lg",
    default: "text-xl",
    large: "text-3xl",
  };
  const imageSizeClasses = {
    small: "h-7 w-7",
    default: "h-9 w-9",
    large: "h-12 w-12",
  };

  return (
    <div className="flex items-center gap-2">
      <div className="overflow-hidden rounded-lg border border-border/70 shadow-soft">
        <img src={logoImage} alt="Promptly logo" className={`${imageSizeClasses[size]} object-cover`} />
      </div>
      <span className={`font-display font-bold text-foreground ${sizeClasses[size]}`}>
        Promptly
      </span>
    </div>
  );
};

export default Logo;
