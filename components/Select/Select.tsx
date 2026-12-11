"use client";

import { useEffect, useId, useRef, useState } from "react";
import clsx from "clsx";
import css from "./Select.module.css";

interface SelectProps {
  label: string;
  placeholder: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  formatValue?: (value: string) => string;
  className?: string;
}

const ChevronIcon = () => (
  <svg
    className={css.chevron}
    width="13"
    height="7"
    viewBox="0 0 13 7"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M1 1l5.5 5L12 1"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Select = ({
  label,
  placeholder,
  options,
  value,
  onChange,
  formatValue,
  className,
}: SelectProps) => {
  const id = useId();
  const labelId = `${id}-label`;
  const listId = `${id}-list`;
  const optionId = (index: number) => `${id}-option-${index}`;

  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isKeyboardUsed, setIsKeyboardUsed] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);

  const selectedIndex = options.indexOf(value);
  const text = value && formatValue ? formatValue(value) : value;

  useEffect(() => {
    if (isOpen && activeIndex >= 0) {
      listRef.current?.children[activeIndex]?.scrollIntoView({
        block: "nearest",
      });
    }
  }, [isOpen, activeIndex]);

  const open = () => {
    if (options.length === 0) return;
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setIsOpen(true);
  };

  const close = () => setIsOpen(false);

  const choose = (index: number) => {
    onChange(options[index]);
    close();
  };

  const findByFirstLetter = (letter: string) => {
    const start = (isOpen ? activeIndex : selectedIndex) + 1;

    for (let step = 0; step < options.length; step += 1) {
      const index = (start + step) % options.length;

      if (options[index].toLowerCase().startsWith(letter.toLowerCase())) {
        return index;
      }
    }

    return -1;
  };

  const handleClick = () => {
    setIsKeyboardUsed(false);

    if (isOpen) {
      close();
    } else {
      open();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const { key } = event;

    setIsKeyboardUsed(true);

    if (key === "Tab") {
      close();
      return;
    }

    if (key === "Escape") {
      if (isOpen) {
        event.preventDefault();
        close();
      }
      return;
    }

    if (key === "ArrowDown" || key === "ArrowUp") {
      event.preventDefault();

      if (!isOpen) {
        open();
        return;
      }

      const step = key === "ArrowDown" ? 1 : -1;
      setActiveIndex((index) =>
        Math.min(Math.max(index + step, 0), options.length - 1),
      );
      return;
    }

    if (key === "Home" || key === "End") {
      event.preventDefault();

      if (!isOpen) {
        open();
      }

      setActiveIndex(key === "Home" ? 0 : options.length - 1);
      return;
    }

    if (key === "Enter" || key === " ") {
      event.preventDefault();

      if (!isOpen) {
        open();
      } else if (activeIndex >= 0) {
        choose(activeIndex);
      }
      return;
    }

    if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const index = findByFirstLetter(key);

      if (index >= 0) {
        setIsOpen(true);
        setActiveIndex(index);
      }
    }
  };

  return (
    <div className={clsx(css.field, className)}>
      <span id={labelId} className={css.label}>
        {label}
      </span>
      <div className={css.wrapper}>
        <div
          role="combobox"
          tabIndex={0}
          className={css.control}
          aria-labelledby={labelId}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={isOpen ? listId : undefined}
          aria-activedescendant={
            isOpen && activeIndex >= 0 ? optionId(activeIndex) : undefined
          }
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          onBlur={close}
        >
          <span className={css.value}>{text || placeholder}</span>
          <ChevronIcon />
        </div>
        {isOpen && (
          <ul
            id={listId}
            ref={listRef}
            role="listbox"
            aria-labelledby={labelId}
            className={css.list}
            onMouseDown={(event) => event.preventDefault()}
          >
            {options.map((option, index) => (
              <li
                key={option}
                id={optionId(index)}
                role="option"
                aria-selected={option === value}
                className={clsx(
                  css.option,
                  isKeyboardUsed && index === activeIndex && css.active,
                )}
                onClick={() => choose(index)}
              >
                {option}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Select;
