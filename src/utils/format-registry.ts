export interface FormatEntry {
  extension: string
  description: string
  mimeType: string
}

const FORMAT_REGISTRY: FormatEntry[] = [
  { extension: ".docx", description: "Microsoft Word", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
  { extension: ".xlsx", description: "Microsoft Excel", mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" },
  { extension: ".pptx", description: "Microsoft PowerPoint", mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation" },
  { extension: ".odt", description: "OpenDocument Text", mimeType: "application/vnd.oasis.opendocument.text" },
  { extension: ".ods", description: "OpenDocument Spreadsheet", mimeType: "application/vnd.oasis.opendocument.spreadsheet" },
  { extension: ".odp", description: "OpenDocument Presentation", mimeType: "application/vnd.oasis.opendocument.presentation" },
  { extension: ".pdf", description: "PDF Document", mimeType: "application/pdf" },
  { extension: ".rtf", description: "Rich Text Format", mimeType: "application/rtf" },
]

const SUPPORTED_EXTENSIONS = new Set(FORMAT_REGISTRY.map(f => f.extension))

export function isSupportedFormat(extension: string): boolean {
  return SUPPORTED_EXTENSIONS.has(extension.toLowerCase())
}

export function getFormatDescription(extension: string): string | undefined {
  const entry = FORMAT_REGISTRY.find(f => f.extension === extension.toLowerCase())
  return entry?.description
}

export function getSupportedExtensions(): string[] {
  return FORMAT_REGISTRY.map(f => f.extension)
}

export function getFormattedSupportList(): string {
  const lines = FORMAT_REGISTRY.map(f => `- ${f.extension.padEnd(7)} ${f.description}`)
  return [
    "Supported document formats:",
    ...lines,
    "",
    "For images and visual analysis, use the 'look_at' tool instead.",
    "For plain text files (.txt, .csv, .md), use the 'read' tool instead.",
  ].join("\n")
}
