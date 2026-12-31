"use client";

import { Button } from "@nextui-org/button";

// Opens the browser's print dialog for the current page. The CV page ships
// print CSS (A4, no site chrome), so "Save as PDF" produces the same document
// as the pre-built /jesse-wright-cv.pdf.
export function PrintButton() {
  return (
    <Button
      color="default"
      radius="full"
      size="sm"
      variant="bordered"
      onPress={() => window.print()}
    >
      Print / save as PDF
    </Button>
  );
}
