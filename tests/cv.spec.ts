import { test, expect } from "@playwright/test";

// The CV page is generated from config/resume.ts + config/publications.ts and
// is the source of the downloadable PDF. Guard that it renders, links the PDF,
// and prints without the site chrome.

test.describe("CV page", () => {
  test("renders the core sections", async ({ page }) => {
    const response = await page.goto("/cv");
    expect(response?.status()).toBe(200);

    await expect(
      page.getByRole("heading", { level: 1, name: "Jesse Wright" }),
    ).toBeVisible();
    for (const name of [
      "Experience",
      "Education",
      "Selected publications",
      "Skills",
    ]) {
      await expect(
        page.getByRole("heading", { name, exact: true }),
      ).toBeVisible();
    }
    await expect(
      page.getByText("Open Data Institute (ODI)").first(),
    ).toBeVisible();
  });

  test("links a PDF that is served as a PDF", async ({ page, request }) => {
    await page.goto("/cv");
    const href = await page
      .getByRole("link", { name: "Download PDF" })
      .getAttribute("href");
    expect(href).toBe("/jesse-wright-cv.pdf");

    const pdf = await request.get(href!);
    expect(pdf.status()).toBe(200);
    expect(pdf.headers()["content-type"]).toContain("application/pdf");
  });

  test("hides site chrome when printing", async ({ page }) => {
    await page.goto("/cv");
    await page.emulateMedia({ media: "print" });
    await expect(page.locator("nav").first()).toBeHidden();
    await expect(page.getByRole("button", { name: /Print/ })).toBeHidden();
    await expect(page.locator("#cv")).toBeVisible();
  });
});
