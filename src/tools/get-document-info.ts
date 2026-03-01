import { extname, basename } from "node:path"
import { validateFile } from "../utils/file-validator.js"
import { getFormatDescription } from "../utils/format-registry.js"
import { formatSizeLabel } from "../utils/error-handler.js"

interface GetDocumentInfoArgs {
  file_path: string
}

export async function handleGetDocumentInfo(args: GetDocumentInfoArgs): Promise<string> {
  const { file_path } = args

  if (!file_path) {
    return "Error: Missing required parameter 'file_path'."
  }

  const validation = await validateFile(file_path)
  if (!validation.valid) {
    return validation.error
  }

  const ext = extname(file_path).toLowerCase()
  const formatDesc = getFormatDescription(ext) ?? "Unknown"

  return [
    `Format: ${ext.slice(1)} (${formatDesc})`,
    `File: ${basename(file_path)}`,
    `Path: ${file_path}`,
    `Size: ${formatSizeLabel(validation.sizeBytes)}`,
  ].join("\n")
}
