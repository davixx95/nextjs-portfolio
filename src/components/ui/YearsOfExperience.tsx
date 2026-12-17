"use client";

import { Fragment, useSyncExternalStore } from "react";
import { yearsLabel } from "@/lib/profile";

const noopSubscribe = () => () => {};

/**
 * "4+" as of the build during hydration, then as of today, so a static page
 * that hasn't been redeployed in a while still shows the right number.
 */
export function YearsOfExperience() {
  const label = useSyncExternalStore(
    noopSubscribe,
    () => yearsLabel(new Date()),
    () => yearsLabel(),
  );
  return <>{label}</>;
}

/** Renders `text`, replacing each `{years}` with <YearsOfExperience />. */
export function WithYears({ text }: { text: string }) {
  const parts = text.split("{years}");
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && <YearsOfExperience />}
          {part}
        </Fragment>
      ))}
    </>
  );
}
