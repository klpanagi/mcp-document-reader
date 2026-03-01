import { describe, it, expect } from "bun:test"
import { createServer } from "../src/server"

describe("server", () => {
  //#given the MCP server factory
  //#when creating a server instance
  //#then it should return a valid McpServer
  it("creates a server without errors", () => {
    const server = createServer()
    expect(server).toBeDefined()
  })
})
