import { describe, expect, it } from "vitest";
import {
  isImageAssetId,
  sniffImageMime,
  widgetImageSrc,
} from "./image-asset";

const pad = (head: number[]) =>
  Uint8Array.from([...head, ...new Array(24).fill(0)]);

describe("sniffImageMime", () => {
  it("reconhece os 4 formatos pelos bytes", () => {
    expect(sniffImageMime(pad([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe("image/png");
    expect(sniffImageMime(pad([0xff, 0xd8, 0xff, 0xe0]))).toBe("image/jpeg");
    expect(sniffImageMime(pad([0x47, 0x49, 0x46, 0x38, 0x39, 0x61]))).toBe("image/gif");
    const webp = pad([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50]);
    expect(sniffImageMime(webp)).toBe("image/webp");
  });
  it("recusa SVG, HTML e arquivos curtos", () => {
    const enc = new TextEncoder();
    expect(sniffImageMime(enc.encode('<svg xmlns="http://www.w3.org/2000/svg"></svg>'))).toBeNull();
    expect(sniffImageMime(enc.encode("<!doctype html><html></html>"))).toBeNull();
    expect(sniffImageMime(Uint8Array.from([0xff, 0xd8, 0xff]))).toBeNull();
  });
});

describe("widgetImageSrc", () => {
  const id = "123e4567-e89b-42d3-a456-426614174000";
  it("monta o caminho same-origin e aceita base de snapshot", () => {
    expect(widgetImageSrc(id)).toBe(`/api/widget-images/${id}`);
    expect(widgetImageSrc(id, "/s/tok/img")).toBe(`/s/tok/img/${id}`);
  });
  it("id fora do formato UUID nunca vira src", () => {
    expect(isImageAssetId("../../etc/passwd")).toBe(false);
    expect(widgetImageSrc("https://x.com/a.png")).toBeNull();
    expect(widgetImageSrc(undefined)).toBeNull();
  });
});
