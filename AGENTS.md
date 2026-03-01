# MCP Document Reader — Project Knowledge Base

## OVERVIEW

TypeScript MCP server for extracting text from office documents. Uses officeparser (MIT, 225K weekly npm downloads) as the parsing engine. Stdio transport, zero system dependencies.

## STRUCTURE

```
mcp-document-reader/
├── src/
│   ├── index.ts                    # Entry point — stdio server bootstrap
│   ├── server.ts                   # MCP server setup, 3 tool registrations
│   ├── tools/
│   │   ├── read-document.ts        # read_document handler
│   │   ├── get-document-info.ts    # get_document_info handler
│   │   └── list-supported-formats.ts  # list_supported_formats handler
│   ├── parser/
│   │   └── document-parser.ts      # officeparser v6 wrapper (parseOffice → AST → toText)
│   └── utils/
│       ├── file-validator.ts       # File existence, extension, size validation
│       ├── format-registry.ts      # Supported format definitions (8 formats)
│       └── error-handler.ts        # Error formatting, size labels
├── test/
│   ├── fixtures/
│   │   └── sample.txt              # Test fixture for unsupported format
│   ├── format-registry.test.ts     # 10 tests
│   ├── file-validator.test.ts      # 3 tests
│   ├── error-handler.test.ts       # 5 tests
│   ├── server.test.ts              # 1 test
│   └── tools.test.ts               # 3 tests
├── package.json                    # @klpanagi/mcp-document-reader v0.1.0
├── tsconfig.json
├── .gitignore
├── LICENSE                         # MIT
└── README.md
```

## SUPPORTED FORMATS

| Extension | Format | MIME Type |
|-----------|--------|-----------|
| `.docx` | Microsoft Word | application/vnd.openxmlformats-officedocument.wordprocessingml.document |
| `.xlsx` | Microsoft Excel | application/vnd.openxmlformats-officedocument.spreadsheetml.sheet |
| `.pptx` | Microsoft PowerPoint | application/vnd.openxmlformats-officedocument.presentationml.presentation |
| `.odt` | OpenDocument Text | application/vnd.oasis.opendocument.text |
| `.ods` | OpenDocument Spreadsheet | application/vnd.oasis.opendocument.spreadsheet |
| `.odp` | OpenDocument Presentation | application/vnd.oasis.opendocument.presentation |
| `.pdf` | PDF Document | application/pdf |
| `.rtf` | Rich Text Format | application/rtf |

## MCP TOOLS

| Tool | Purpose | Key Args |
|------|---------|----------|
| `read_document` | Extract text content from document | `file_path` (required), `include_metadata` (optional) |
| `get_document_info` | Get format, size metadata without extracting | `file_path` (required) |
| `list_supported_formats` | List all supported extensions | None |

## DEPENDENCIES

| Package | Purpose | License |
|---------|---------|---------|
| `@modelcontextprotocol/sdk` ^1.12.1 | MCP server framework (stdio transport, tool registration) | MIT |
| `officeparser` ^6.0.4 | Office document parsing (8 formats, AST output, pure JS) | MIT |

## KEY DESIGN DECISIONS

- **officeparser v6 API**: Uses `parseOffice(filePath, config) → Promise<OfficeParserAST>` then `.toText()` for plain text extraction
- **Size guards**: Max 50MB file size (`MAX_FILE_SIZE_MB` env), max 500K chars output (`MAX_OUTPUT_CHARS` env)
- **Error-as-string pattern**: Tool handlers return error strings prefixed with `"Error:"` — MCP server sets `isError: true` on those responses
- **No system dependencies**: Pure JavaScript — no LibreOffice, Pandoc, or Python required

## COMMANDS

```bash
bun install           # Install dependencies
bun test              # Run 22 tests
bun run build         # Compile TypeScript → dist/
bun run typecheck     # tsc --noEmit
bun run start         # Start MCP server (stdio)
```

## INTEGRATION WITH MATRIXX

This MCP server is auto-registered as a built-in MCP in Matrixx. The config lives at `src/mcp/document-reader.ts` in the Matrixx repo. Users can disable it via `disabled_mcps: ["document_reader"]` in matrixx.json.

Niobe's system prompt references `read_document` and `get_document_info` MCP tools in its `<document_analysis>` section, guiding when to use them vs `look_at` vs `read`.

## PUBLISHING

Not yet published. When ready:
1. Create GitHub repo: `klpanagi/mcp-document-reader`
2. Push code
3. `npm publish --access public` (or set up GitHub Actions CI)

## ANTI-PATTERNS

| Category | Forbidden |
|----------|-----------|
| System deps | No LibreOffice, Pandoc, Python — pure JS only |
| Binary parsing | Don't parse ZIP/XML manually — officeparser handles it |
| Large files | Don't load entire file into memory for validation — use `stat()` first |
| MIME guessing | Don't infer format from content — use file extension via format-registry |
