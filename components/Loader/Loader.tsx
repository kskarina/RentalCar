import css from "./Loader.module.css";

interface LoaderProps {
  title?: string;
  text?: string;
}

const Loader = ({
  title = "Loading cars...",
  text = "Please wait while we fetch the best cars for you",
}: LoaderProps) => (
  <div className={css.modal} role="status">
    <svg
      className={css.spinner}
      width="72"
      height="72"
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle className={css.track} cx="36" cy="36" r="33" strokeWidth="6" />
      <circle
        className={css.arc}
        cx="36"
        cy="36"
        r="33"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="46 161.4"
        transform="rotate(-95 36 36)"
      />
    </svg>
    <div className={css.text}>
      <p className={css.title}>{title}</p>
      <p>{text}</p>
    </div>
  </div>
);

export default Loader;
