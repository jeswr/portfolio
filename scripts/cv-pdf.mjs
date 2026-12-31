// Prints the /cv page of the PRODUCTION build to public/jesse-wright-cv.pdf.
//
//   npm run cv:pdf                    # builds, serves on a spare port, prints
//   CV_URL=https://jeswr.org/cv node scripts/cv-pdf.mjs   # print a live page
//   CV_OUT=out.pdf node scripts/cv-pdf.mjs                # custom output path
//
// The page carries its own A4 print CSS (styles/globals.css), so this produces
// the same document a visitor gets from the browser's "Save as PDF".
import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

import { chromium } from "@playwright/test";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.resolve(
  root,
  process.env.CV_OUT ?? "public/jesse-wright-cv.pdf",
);
const port = Number(process.env.CV_PORT ?? 3123);

let server;
let url = process.env.CV_URL;

if (!url) {
  url = `http://localhost:${port}/cv`;
  // detached: own process group, so we can stop npx AND the next-server child.
  server = spawn("npx", ["next", "start", "-p", String(port)], {
    cwd: root,
    stdio: "ignore",
    detached: true,
  });
  // Wait for the server to answer.
  for (let i = 0; ; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) break;
    } catch {
      /* not up yet */
    }
    if (i > 120) throw new Error(`Server did not start on ${url}`);
    await delay(500);
  }
}

// CHROMIUM_PATH lets you point at an existing Chromium instead of the one
// `npx playwright install` downloads.
const browser = await chromium.launch(
  process.env.CHROMIUM_PATH
    ? { executablePath: process.env.CHROMIUM_PATH }
    : undefined,
);
try {
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  await page.emulateMedia({ media: "print" });
  await page.pdf({
    path: out,
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
  });
  console.log(`Wrote ${path.relative(root, out)} from ${url}`);
} finally {
  await browser.close();
  if (server) process.kill(-server.pid);
}
