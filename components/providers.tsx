"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import { useFeedback } from "@/lib/store";
import { AddedNotice } from "@/components/added-notice";

const loadFeatures = () => import("@/lib/motion-features").then((module) => module.default);

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        {children}
        <AddedNotice />
        <Announcer />
      </MotionConfig>
    </LazyMotion>
  );
}

function Announcer() {
  const message = useFeedback((state) => state.message);
  return (
    <p role="status" className="sr-only">
      {message}
    </p>
  );
}
