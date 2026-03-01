import { parseOffice } from "officeparser"
import type { OfficeParserConfig, OfficeParserAST } from "officeparser"

const DEFAULT_MAX_OUTPUT_CHARS = 500_000

function getMaxOutputChars(): number {
  const envValue = process.env.MAX_OUTPUT_CHARS
  const parsed = envValue ? parseInt(envValue, 10) : DEFAULT_MAX_OUTPUT_CHARS
  return isNaN(parsed) ? DEFAULT_MAX_OUTPUT_CHARS : parsed
}

const PARSER_CONFIG: OfficeParserConfig = {
  newlineDelimiter: "\n",
  ignoreNotes: false,
  putNotesAtLast: true,
  outputErrorToConsole: false,
}

export interface ParsedDocument {
  text: string
  metadata: OfficeParserAST["metadata"]
}

export async function parseDocument(filePath: string): Promise<ParsedDocument> {
  const ast = await parseOffice(filePath, PARSER_CONFIG)
  let text = ast.toText()

  if (!text || text.trim().length === 0) {
    text = "(Document appears to be empty or contains no extractable text)"
  }

  const maxChars = getMaxOutputChars()
  if (text.length > maxChars) {
    const truncated = text.slice(0, maxChars)
    text = `${truncated}\n\n[Truncated: document contains ~${text.length.toLocaleString()} characters. Showing first ${maxChars.toLocaleString()}. Consider extracting specific sections.]`
  }

  return { text, metadata: ast.metadata }
}
