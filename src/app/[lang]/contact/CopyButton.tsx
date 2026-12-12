"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import styles from "./page.module.css";

type CopyButtonProps = {
  value: string;
  label: string;
  copiedLabel: string;
};

export function CopyButton({ value, label, copiedLabel }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }

    setCopied(true);

    if (timerRef.current !== null) window.clearTimeout(timerRef.current);

    timerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <button
        type="button"
        className={styles["copy-button"]}
        aria-label={label}
        data-copied={copied}
        onClick={handleCopy}
      >
        <span className={styles["copy-icon"]} aria-hidden="true">
          <Copy size={18} strokeWidth={1.8} />
        </span>
        <span className={styles["copy-check"]} aria-hidden="true">
          <Check size={18} strokeWidth={2.2} />
        </span>
      </button>
      <span className={styles["visually-hidden"]} role="status">
        {copied ? copiedLabel : ""}
      </span>
    </>
  );
}
