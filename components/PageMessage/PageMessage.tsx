import clsx from "clsx";
import css from "./PageMessage.module.css";

interface PageMessageProps {
  title: string;
  text: string;
  children?: React.ReactNode;
}

const PageMessage = ({ title, text, children }: PageMessageProps) => (
  <section className={clsx("container", css.message)}>
    <h1 className={css.title}>{title}</h1>
    <p className={css.text}>{text}</p>
    {children && <div className={css.action}>{children}</div>}
  </section>
);

export default PageMessage;
