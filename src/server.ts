import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { z } from "zod"
import { handleReadDocument } from "./tools/read-document.js"
import { handleGetDocumentInfo } from "./tools/get-document-info.js"
import { handleListSupportedFormats } from "./tools/list-supported-formats.js"

export function createServer(): McpServer {
  const server = new McpServer({
    name: "mcp-document-reader",
    version: "0.1.0",
  })

  server.tool(
    "read_document",
    "Extract text content from an office document (DOCX, XLSX, PPTX, PDF, ODT, ODS, ODP, RTF). Returns the full text content of the document.",
    {
      file_path: z.string().describe("Absolute path to the document file"),
      include_metadata: z.boolean().optional().default(false).describe("Include document metadata header (format, size) above the extracted text"),
    },
    async ({ file_path, include_metadata }) => {
      const result = await handleReadDocument({ file_path, include_metadata })
      const isError = result.startsWith("Error:")
      return { content: [{ type: "text" as const, text: result }], isError }
    },
  )

  server.tool(
    "get_document_info",
    "Get metadata about a document file (format, size) without extracting its full content. Use this to check a document before reading it.",
    {
      file_path: z.string().describe("Absolute path to the document file"),
    },
    async ({ file_path }) => {
      const result = await handleGetDocumentInfo({ file_path })
      const isError = result.startsWith("Error:")
      return { content: [{ type: "text" as const, text: result }], isError }
    },
  )

  server.tool(
    "list_supported_formats",
    "List all document formats supported by the document reader.",
    {},
    async () => {
      const result = handleListSupportedFormats()
      return { content: [{ type: "text" as const, text: result }] }
    },
  )

  return server
}
