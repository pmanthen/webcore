import { describe, expect, it } from "vitest";

import {
  cloudLessonsBlocks,
  cloudLessonsMeta,
  cloudLessonsPlainText,
} from "@/content/insights/cloud-lessons";
import { readingMinutesFromText } from "@/lib/reading-time";

describe("cloud lessons essay", () => {
  it("keeps the published date consistent (the live page disagreed with itself)", () => {
    expect(cloudLessonsMeta.publishedAt).toBe("2026-08-11");
    expect(cloudLessonsMeta.displayDate).toBe("Aug 11, 2026");
  });

  it("computes reading time from the actual copy instead of an inflated label", () => {
    const words = cloudLessonsPlainText().trim().split(/\s+/).length;
    const minutes = readingMinutesFromText(cloudLessonsPlainText());

    expect(words).toBeGreaterThan(1500);
    expect(minutes).toBe(Math.round(words / 240));
    expect(minutes).toBeGreaterThanOrEqual(7);
    expect(minutes).toBeLessThan(18);
  });

  it("keeps the original thesis and does not point at unpublished sibling essays", () => {
    const text = cloudLessonsPlainText();

    expect(text).toMatch(/lost decade/i);
    expect(text).toMatch(/evaluation harness/i);
    expect(text).not.toMatch(/cutting cloud spend/i);
    expect(text).not.toMatch(/shipping AI copilots/i);
    expect(cloudLessonsBlocks.some((block) => block.type === "table")).toBe(
      true,
    );
  });
});

describe("readingMinutesFromText", () => {
  it("rounds to at least one minute", () => {
    expect(readingMinutesFromText("hello world")).toBe(1);
  });

  it("uses 240 words per minute", () => {
    const text = Array.from({ length: 480 }, (_, i) => `w${i}`).join(" ");
    expect(readingMinutesFromText(text)).toBe(2);
  });
});
