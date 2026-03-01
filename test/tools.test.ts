import { describe, it, expect } from "bun:test"
import { handleReadDocument } from "../src/tools/read-document"
import { handleGetDocumentInfo } from "../src/tools/get-document-info"
import { handleListSupportedFormats } from "../src/tools/list-supported-formats"

describe("read_document tool", () => {
  //#given a missing file_path parameter
  //#when calling read_document
  //#then it should return a missing parameter error
  it("returns error for missing file_path", async () => {
    const result = await handleReadDocument({ file_path: "" })
    expect(result).toContain("Error:")
  })

  //#given a non-existent file path
  //#when calling read_document
  //#then it should return file not found error
  it("returns error for non-existent file", async () => {
    const result = await handleReadDocument({ file_path: "/nonexistent/file.docx" })
    expect(result).toContain("File not found")
  })

  //#given a file with unsupported format
  //#when calling read_document
  //#then it should return unsupported format error
  it("returns error for unsupported format", async () => {
    const result = await handleReadDocument({ file_path: "/some/file.jpg" })
    expect(result).toContain("Unsupported format")
  })
})

describe("get_document_info tool", () => {
  //#given a missing file_path parameter
  //#when calling get_document_info
  //#then it should return a missing parameter error
  it("returns error for missing file_path", async () => {
    const result = await handleGetDocumentInfo({ file_path: "" })
    expect(result).toContain("Error:")
  })

  //#given a non-existent file path
  //#when calling get_document_info
  //#then it should return file not found error
  it("returns error for non-existent file", async () => {
    const result = await handleGetDocumentInfo({ file_path: "/nonexistent/file.pdf" })
    expect(result).toContain("File not found")
  })
})

describe("list_supported_formats tool", () => {
  //#given no input
  //#when calling list_supported_formats
  //#then it should return all 8 formats
  it("returns formatted list of all supported formats", () => {
    const result = handleListSupportedFormats()
    expect(result).toContain(".docx")
    expect(result).toContain(".xlsx")
    expect(result).toContain(".pptx")
    expect(result).toContain(".odt")
    expect(result).toContain(".ods")
    expect(result).toContain(".odp")
    expect(result).toContain(".pdf")
    expect(result).toContain(".rtf")
    expect(result).toContain("Supported document formats:")
  })
})
