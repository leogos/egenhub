"use client";

import { useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/Button/Button";
import styles from "./References.module.css";

type ProjectDialogProps = {
  titleId: string;
  title: string;
  triggerLabel: string;
  triggerAriaLabel: string;
  closeLabel: string;
  children: ReactNode;
};

export function ProjectDialog({
  titleId,
  title,
  triggerLabel,
  triggerAriaLabel,
  closeLabel,
  children,
}: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <Button
        className={styles["action"]}
        aria-haspopup="dialog"
        aria-label={triggerAriaLabel}
        onClick={() => dialogRef.current?.showModal()}
      >
        {triggerLabel}
      </Button>

      <dialog
        ref={dialogRef}
        className={styles["dialog"]}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className={styles["dialog-body"]}>
          <div className={styles["dialog-head"]}>
            <h3 className={styles["dialog-title"]} id={titleId}>
              {title}
            </h3>
            <Button
              className={styles["action"]}
              variant="secondary"
              theme="light"
              aria-label={closeLabel}
              icon={
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              }
              onClick={() => dialogRef.current?.close()}
            />
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
