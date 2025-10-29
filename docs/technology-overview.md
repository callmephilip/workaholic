# Technology Overview

This document provides an overview of the technologies and tools used in the Workaholic project.

## Core Technologies

### Cloudflare Workers
Cloudflare Workers is a serverless execution environment that allows you to create and deploy applications globally without managing servers. This project is built on the Cloudflare Workers platform, providing:
- Edge computing capabilities
- Low-latency responses worldwide
- Automatic scaling
- Built-in observability (enabled in configuration)

**Configuration**: `wrangler.jsonc`
**Compatibility Date**: 2025-10-24

### TypeScript
TypeScript is the primary programming language for this project, providing static typing and enhanced developer experience.

**Version**: 5.5.2
**Configuration**: `tsconfig.json`

**Key TypeScript Settings**:
- Target: ES2021
- Module: ES2022
- Strict mode enabled
- JSX: React JSX
- Module resolution: Bundler

### Wrangler
Wrangler is Cloudflare's official CLI tool for managing and deploying Workers applications.

**Version**: 4.45.1
**Key Commands**:
- `npm run dev` - Start local development server
- `npm run deploy` - Deploy to Cloudflare
- `npm run cf-typegen` - Generate TypeScript types for bindings

## Testing Framework

### Vitest
Vitest is a blazing-fast unit test framework powered by Vite.

**Version**: 3.2.0
**Test Location**: `test/` directory

### Cloudflare Vitest Pool Workers
This package provides specialized test utilities for Cloudflare Workers, enabling both unit and integration testing.

**Version**: 0.8.19
**Features**:
- `createExecutionContext()` - Create test execution contexts
- `SELF` - Integration-style testing with actual fetch requests
- `env` - Access to environment bindings in tests

## Runtime Features

### Node.js Compatibility
The project uses Cloudflare's Node.js compatibility layer to access Node.js APIs within the Workers runtime.

**Enabled via**: `compatibility_flags: ["nodejs_compat"]` in wrangler.jsonc

**Node.js APIs Used**:
- `node:events` - EventEmitter for event-driven architecture

### Custom TypedEventEmitter
The project includes a custom type-safe wrapper around Node's EventEmitter (`src/typed-event-emitter.ts`) that provides:
- Compile-time type safety for event names and arguments
- Full EventEmitter API compatibility
- Generic type support for custom event schemas

## Development Tools

### npm/Node.js
Package management and script execution.

**Key Scripts**:
- `test` - Run test suite with Vitest
- `start` - Alias for development server
- `deploy` - Production deployment

## Project Structure

```
workaholic/
├── src/
│   ├── index.ts                 # Main Worker entry point
│   └── typed-event-emitter.ts   # Type-safe EventEmitter wrapper
├── test/
│   ├── index.spec.ts            # Worker tests
│   ├── env.d.ts                 # Test environment types
│   └── tsconfig.json            # Test TypeScript config
├── docs/
│   └── technology-overview.md   # This file
├── package.json                 # Project metadata and dependencies
├── tsconfig.json                # TypeScript configuration
└── wrangler.jsonc               # Cloudflare Workers configuration
```

## Additional Resources

- [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
- [Wrangler Configuration](https://developers.cloudflare.com/workers/wrangler/configuration/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Vitest Documentation](https://vitest.dev/)
- [Node.js EventEmitter](https://nodejs.org/api/events.html)
