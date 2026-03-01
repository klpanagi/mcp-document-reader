import { describe, it, expect } from "bun:test"
import { join } from "node:path"
import { validateFile } from "../src/utils/file-validator"

const FIXTURES_DIR = join(import.meta.dir, "fixtures")

describe("file-validator", () => {
  //#given a path to a non-existent file
  //#when validating
  //#then it should return an error
  it("returns error for non-existent file", async () => {
    const result = await validateFile("/nonexistent/path/to/file.docx")
    expect(result.valid).toBe(false)
    if (!result.valid) {
      expect(result.error).toContain("File not found")
    }
  })

  //#given a file with no extension
  //#when validating
  //#then it should return an error about missing extension
  it("returns error for file with no extension", async () => {
    const result = await validateFile("/some/path/noext")
    expect(result.valid).toBe(false)
    if (!result.valid) {
      expect(result.error).toContain("no extension")
    }
  })

  //#given a file with an unsupported extension
  //#when validating
  //#then it should return an error listing supported formats
  it("returns error for unsupported format", async () => {
    const txtFile = join(FIXTURES_DIR, "sample.txt")
    const result = await validateFile(txtFile)
    expect(result.valid).toBe(false)
    if (!result.valid) {
      expect(result.error).toContain("Unsupported format")
      expect(result.error).toContain(".txt")
      expect(result.error).toContain(".docx")
    }
  })
})
