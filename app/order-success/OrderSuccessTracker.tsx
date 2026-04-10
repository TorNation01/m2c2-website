"use client";

import { usePlausible } from "next-plausible";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

export function OrderSuccessTracker() {
  const plausible = usePlausible();
  const search = useSearchParams();
  const done = useRef(false);

  useEffect(() => {
    const pi = search.get("payment_intent");
    if (!pi || done.current) return;
    done.current = true;
    plausible("Purchase Completed");
  }, [plausible, search]);

  return null;
}
