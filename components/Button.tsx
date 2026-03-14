import clsx from "clsx";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "primaryRed" | "secondary" | "secondaryInvert";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  asChild?: boolean;
  href?: string;
};

const variantClasses: Record<Variant, string> = {
  primary: "btn btn-primary",
  primaryRed: "btn btn-primary-red",
  secondary: "btn btn-secondary",
  secondaryInvert: "btn btn-secondary-invert"
};

export default function Button({
  variant = "primary",
  className,
  asChild,
  href,
  ...props
}: ButtonProps) {
  const classes = clsx(variantClasses[variant], "hover:scale-[1.02]", className);

  if (asChild && href) {
    return (
      <a className={classes} href={href}>
        {props.children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {props.children}
    </button>
  );
}
