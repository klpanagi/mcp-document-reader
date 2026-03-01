import { extname, basename } from "node:path"
import { validateFile } from "../utils/file-validator.js"
import { getFormatDescription } from "../utils/format-registry.js"
import { formatParseError, formatSizeLabel } from "../utils/error-handler.js"
import { parseDocument } from "../parser/document-parser.js"

interface ReadDocumentArgs {
  file_path: string
  include_metadata?: boolean
}

export async function handleReadDocument(args: ReadDocumentArgs): Promise<string> {
  const { file_path, include_metadata = false } = args

  if (!file_path) {
    return "Error: Missing required parameter 'file_path'."
  }

  const validation = await validateFile(file_path)
  if (!validation.valid) {
    return validation.error
  }

  let parsed
  try {
    parsed = await parseDocument(file_path)
  } catch (error) {
    return formatParseError(file_path, error)
  }

  if (!include_metadata) {
    return parsed.text
  }

  const ext = extname(file_path).toLowerCase()
  const formatDesc = getFormatDescription(ext) ?? "Unknown"
  const header = [
    "---",
    `format: ${ext.slice(1)} (${formatDesc})`,
    `file: ${basename(file_path)}`,
    `size: ${formatSizeLabel(validation.sizeBytes)}`,
    "---",
    "",
  ].join("\n")

  return header + parsed.text
}
