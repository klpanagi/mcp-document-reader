import { stat } from "node:fs/promises"
import { extname } from "node:path"
import { isSupportedFormat, getSupportedExtensions } from "./format-registry.js"

const DEFAULT_MAX_SIZE_MB = 50

function getMaxSizeBytes(): number {
  const envValue = process.env.MAX_FILE_SIZE_MB
  const mb = envValue ? parseInt(envValue, 10) : DEFAULT_MAX_SIZE_MB
  return (isNaN(mb) ? DEFAULT_MAX_SIZE_MB : mb) * 1024 * 1024
}

export type ValidationResult =
  | { valid: true; extension: string; sizeBytes: number }
  | { valid: false; error: string }

export async function validateFile(filePath: string): Promise<ValidationResult> {
  const extension = extname(filePath).toLowerCase()

  if (!extension) {
    return { valid: false, error: `Error: File has no extension. Supported: ${getSupportedExtensions().join(", ")}` }
  }

  if (!isSupportedFormat(extension)) {
    return {
      valid: false,
      error: `Error: Unsupported format '${extension}'. Supported: ${getSupportedExtensions().join(", ")}`,
    }
  }

  let fileStats
  try {
    fileStats = await stat(filePath)
  } catch {
    return { valid: false, error: `Error: File not found: ${filePath}` }
  }

  if (!fileStats.isFile()) {
    return { valid: false, error: `Error: Path is not a file: ${filePath}` }
  }

  const maxSize = getMaxSizeBytes()
  if (fileStats.size > maxSize) {
    const maxMb = Math.round(maxSize / (1024 * 1024))
    return {
      valid: false,
      error: `Error: File exceeds maximum size (${maxMb}MB). Consider extracting specific pages or sections.`,
    }
  }

  return { valid: true, extension, sizeBytes: fileStats.size }
}
