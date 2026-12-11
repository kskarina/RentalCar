import clsx from "clsx";
import css from "./Button.module.css";

type ButtonProps = React.ComponentProps<"button"> & {
  variant?: "primary" | "outline";
};

const Button = ({
  variant = "primary",
  type = "button",
  className,
  ...props
}: ButtonProps) => (
  <button
    type={type}
    className={clsx(
      css.button,
      variant === "outline" && css.outline,
      className,
    )}
    {...props}
  />
);

export default Button;
