"use client";

import { Button } from "./ui/button";

export function PrintActions({ filename }: { filename: string }) {
  return (
    <div className="no-print mb-4 flex gap-2">
      <Button onClick={() => window.print()}>Cetak / Download PDF</Button>
      <Button
        variant="secondary"
        onClick={() => {
          const blob = new Blob([document.body.innerText], { type: "text/plain;charset=utf-8" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `${filename}.txt`;
          a.click();
        }}
      >
        Unduh teks
      </Button>
    </div>
  );
}
