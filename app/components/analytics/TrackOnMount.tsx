"use client";

import { usePlausible } from "next-plausible";
import { useEffect, useRef } from "react";

export function TrackOnMount({
  event,
  props,
}: {
  event: string;
  props?: Record<string, string | number | boolean>;
}) {
  const plausible = usePlausible();
  const done = useRef(false);
  const key = JSON.stringify(props ?? null);

  useEffect(() => {
    if (done.current) return;
    done.current = true;
    const parsed =
      key === "null" ? undefined : (JSON.parse(key) as Record<string, string | number | boolean>);
    plausible(event, parsed ? { props: parsed } : undefined);
  }, [event, plausible, key]);

  return null;
}
