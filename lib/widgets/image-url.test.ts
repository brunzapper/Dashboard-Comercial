import { describe, expect, it } from "vitest";
import { sanitizeHttpsUrl, sanitizeImageSettings } from "./image-url";

const id = "123e4567-e89b-42d3-a456-426614174000";

describe("sanitizeImageSettings", () => {
  it("mantém assetId UUID e descarta a url legada", () => {
    const out = sanitizeImageSettings({
      image: { assetId: id, url: "https://x.com/a.png", fit: "cover" },
    });
    expect(out.image?.assetId).toBe(id);
    expect(out.image?.url).toBeUndefined();
    expect(out.image?.fit).toBe("cover");
  });
  it("assetId fora do formato UUID é descartado", () => {
    expect(
      sanitizeImageSettings({ image: { assetId: "../x" } }).image?.assetId
    ).toBeUndefined();
  });
  it("href do clique segue só https", () => {
    const out = sanitizeImageSettings({
      image: { click: { action: "link", href: "javascript:alert(1)" } },
    });
    expect(out.image?.click?.href).toBeUndefined();
    expect(sanitizeHttpsUrl("https://a.com/x")).toBe("https://a.com/x");
  });
  it("sem image devolve o objeto intocado", () => {
    const s = { note: undefined };
    expect(sanitizeImageSettings(s)).toBe(s);
  });
});
