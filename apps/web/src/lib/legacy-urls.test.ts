import { describe, expect, it } from "vitest";
import { parseLegacyUrl } from "./legacy-urls";

describe("parseLegacyUrl", () => {
  it("recognises old clip pages", () => {
    expect(parseLegacyUrl("/clips/cmnafs59m003mp4wkxxm2mdud")).toEqual({ kind: "clip" });
  });

  it("recognises old streamer pages, lowercased", () => {
    expect(parseLegacyUrl("/streamers/KoboldZiel")).toEqual({
      kind: "streamer",
      name: "koboldziel",
    });
  });

  it.each([
    "/clips",
    "/clips/weekly",
    "/clips/best-of",
    "/clips/featured",
    "/clip/732b4aaa-f31f-47b2-a260-2c974be789ad",
    "/streamers",
    "/streamers/koboldziel/opengraph-image",
    "/c/koboldziel",
  ])("leaves %s alone", (path) => {
    expect(parseLegacyUrl(path)).toBeNull();
  });
});
