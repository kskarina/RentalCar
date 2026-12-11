import Link from "next/link";
import clsx from "clsx";
import css from "./Button.module.css";

type ButtonLinkProps = React.ComponentProps<typeof Link>;

const ButtonLink = ({ className, ...props }: ButtonLinkProps) => (
  <Link className={clsx(css.button, className)} {...props} />
);

export default ButtonLink;
