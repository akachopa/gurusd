"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { boredClassAction } from "@/app/actions/content";
import { Button } from "@/components/ui/button";

export function BoredButton({ topic }: { topic: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div>
      <Button
        variant="yellow"
        disabled={pending}
        onClick={async () => {
          setPending(true);
          const result = await boredClassAction(topic);
          setPending(false);
          if (result.error) setError(result.error);
          if (result.id) router.push(`/activities?highlight=${result.id}`);
        }}
      >
        {pending ? "Menyiapkan..." : "😴 Kelas Mulai Bosan?"}
      </Button>
      {error ? <p className="mt-2 text-sm text-danger">{error}</p> : null}
    </div>
  );
}
