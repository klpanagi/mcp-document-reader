import { describe, it, expect } from "bun:test"
import { formatParseError, formatSizeLabel } from "../src/utils/error-handler"

describe("error-handler", () => {
  describe("formatParseError", () => {
    //#given an Error object
    //#when formatting the parse error
    //#then it should include the error message and file path
    it("formats Error instances", () => {
      const result = formatParseError("/path/to/doc.docx", new Error("corrupt zip"))
      expect(result).toContain("Failed to parse document")
      expect(result).toContain("/path/to/doc.docx")
      expect(result).toContain("corrupt zip")
    })

    //#given a string error
    //#when formatting the parse error
    //#then it should include the string and file path
    it("formats string errors", () => {
      const result = formatParseError("/path/to/doc.xlsx", "unknown failure")
      expect(result).toContain("unknown failure")
      expect(result).toContain("/path/to/doc.xlsx")
    })
  })

  describe("formatSizeLabel", () => {
    //#given various byte sizes
    //#when formatting as human-readable labels
    //#then it should use appropriate units
    it("formats bytes", () => {
      expect(formatSizeLabel(500)).toBe("500 B")
    })

    it("formats kilobytes", () => {
      expect(formatSizeLabel(2048)).toBe("2.0 KB")
    })

    it("formats megabytes", () => {
      expect(formatSizeLabel(5 * 1024 * 1024)).toBe("5.0 MB")
    })
  })
})
