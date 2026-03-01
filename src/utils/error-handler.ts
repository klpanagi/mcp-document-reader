export function formatParseError(filePath: string, error: unknown): string {
  const message = error instanceof Error ? error.message : String(error)
  return `Error: Failed to parse document '${filePath}': ${message}`
}

export function formatSizeLabel(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
