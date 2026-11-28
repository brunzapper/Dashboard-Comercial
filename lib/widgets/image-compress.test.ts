import { describe, expect, it } from "vitest";
import { IMAGE_MAX_BYTES } from "./image-asset";
import { canKeepOriginal, fitDimensions, IMAGE_MAX_SIDE } from "./image-compress";

describe("canKeepOriginal", () => {
  it("mantém imagem aceita, leve e de tamanho razoável", () => {
    expect(canKeepOriginal("image/png", 500_000, 1200, 800)).toBe(true);
  });
  it("recodifica quando passa do teto de bytes ou de dimensão", () => {
    expect(canKeepOriginal("image/jpeg", IMAGE_MAX_BYTES + 1, 1200, 800)).toBe(false);
    expect(canKeepOriginal("image/jpeg", 100_000, IMAGE_MAX_SIDE + 1, 800)).toBe(false);
  });
  it("formatos fora da lista (SVG, AVIF, HEIC) sempre convertem", () => {
    expect(canKeepOriginal("image/svg+xml", 1000, 100, 100)).toBe(false);
    expect(canKeepOriginal("image/avif", 1000, 100, 100)).toBe(false);
    expect(canKeepOriginal("", 1000, 100, 100)).toBe(false);
  });
});

describe("fitDimensions", () => {
  it("reduz pelo maior lado, mantendo a proporção", () => {
    expect(fitDimensions(5000, 2500, 2500)).toEqual({ width: 2500, height: 1250 });
    expect(fitDimensions(1000, 4000, 2000)).toEqual({ width: 500, height: 2000 });
  });
  it("nunca amplia", () => {
    expect(fitDimensions(300, 200, 2560)).toEqual({ width: 300, height: 200 });
  });
});
