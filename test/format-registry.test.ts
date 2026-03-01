import { describe, it, expect } from "bun:test"
import {
  isSupportedFormat,
  getFormatDescription,
  getSupportedExtensions,
  getFormattedSupportList,
} from "../src/utils/format-registry"

describe("format-registry", () => {
  describe("isSupportedFormat", () => {
    //#given a supported extension
    //#when checking if it's supported
    //#then it should return true
    it("returns true for all supported formats", () => {
      const supported = [".docx", ".xlsx", ".pptx", ".odt", ".ods", ".odp", ".pdf", ".rtf"]
      for (const ext of supported) {
        expect(isSupportedFormat(ext)).toBe(true)
      }
    })

    //#given an unsupported extension
    //#when checking if it's supported
    //#then it should return false
    it("returns false for unsupported formats", () => {
      const unsupported = [".txt", ".csv", ".md", ".png", ".jpg", ".html", ".json", ".xml"]
      for (const ext of unsupported) {
        expect(isSupportedFormat(ext)).toBe(false)
      }
    })

    //#given a mixed-case extension
    //#when checking if it's supported
    //#then it should handle case-insensitively
    it("handles case-insensitive matching", () => {
      expect(isSupportedFormat(".DOCX")).toBe(true)
      expect(isSupportedFormat(".Pdf")).toBe(true)
    })
  })

  describe("getFormatDescription", () => {
    //#given a known extension
    //#when getting its description
    //#then it should return the human-readable format name
    it("returns description for known formats", () => {
      expect(getFormatDescription(".docx")).toBe("Microsoft Word")
      expect(getFormatDescription(".xlsx")).toBe("Microsoft Excel")
      expect(getFormatDescription(".pdf")).toBe("PDF Document")
    })

    //#given an unknown extension
    //#when getting its description
    //#then it should return undefined
    it("returns undefined for unknown formats", () => {
      expect(getFormatDescription(".txt")).toBeUndefined()
      expect(getFormatDescription(".xyz")).toBeUndefined()
    })
  })

  describe("getSupportedExtensions", () => {
    //#given the format registry
    //#when listing supported extensions
    //#then it should return all 8 formats
    it("returns all 8 supported extensions", () => {
      const extensions = getSupportedExtensions()
      expect(extensions).toHaveLength(8)
      expect(extensions).toContain(".docx")
      expect(extensions).toContain(".pdf")
      expect(extensions).toContain(".rtf")
    })
  })

  describe("getFormattedSupportList", () => {
    //#given the format registry
    //#when getting the formatted list
    //#then it should contain all formats and usage guidance
    it("includes all formats and tool guidance", () => {
      const list = getFormattedSupportList()
      expect(list).toContain(".docx")
      expect(list).toContain(".pdf")
      expect(list).toContain("look_at")
      expect(list).toContain("read")
    })
  })
})
