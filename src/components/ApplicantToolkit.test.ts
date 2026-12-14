import { describe, expect, it } from "vitest";
import {
  ALL_DEALS_URL,
  APPLICANT_TOOLKIT_RESOURCES,
} from "./ApplicantToolkit";

describe("ApplicantToolkit partner links", () => {
  it("routes all toolkit offers through ndnanalytics.com/go with afripath campaign", () => {
    expect(APPLICANT_TOOLKIT_RESOURCES.length).toBeGreaterThanOrEqual(4);
    for (const item of APPLICANT_TOOLKIT_RESOURCES) {
      const url = new URL(item.href);
      expect(url.protocol).toBe("https:");
      expect(url.hostname).toBe("www.ndnanalytics.com");
      expect(url.pathname.startsWith("/go/")).toBe(true);
      expect(url.searchParams.get("campaign")).toBe("afripath");
    }
    expect(ALL_DEALS_URL.startsWith("https://www.ndnanalytics.com/deals")).toBe(true);
  });
});
