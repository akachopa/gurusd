"use client";

import { useState } from "react";
import { Button } from "./ui/button";

export function ShareLink({ path }: { path: string }) {
  const [done, setDone] = useState(false);
  return (
    <Button
      type="button"
      variant="secondary"
      onClick={async () => {
        const url = `${window.location.origin}${path}`;
        await navigator.clipboard.writeText(url);
        setDone(true);
      }}
    >
      {done ? "Tautan tersalin" : "Bagikan"}
    </Button>
  );
}
