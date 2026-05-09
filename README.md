# Lorem Source API

![badge0](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white)
![badge1](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![badge2](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

## Overview
Placeholder text generator API providing multiple flavor profiles for mock content.

## Features
- CRUD operations for text flavors.
- In-memory data persistence.
- Zod-based request validation.

## Tech Stack
- Node.js, Express, TypeScript, Zod.

## Getting Started
1. Install dependencies: `npm install`
2. Start server: `npm run dev`

## API Reference
| Method | Path | Description |
|---|---|---|
| GET | /flavors | List all flavors |
| GET | /flavors/:id | Get specific flavor |
| POST | /flavors | Create new flavor |
| PATCH | /flavors/:id | Update flavor |
| DELETE | /flavors/:id | Delete flavor |

## Project Structure
- src/routes
- src/services
- src/schemas
- src/store

## Available Scripts
- `npm run dev`: Start watch mode
- `npm run build`: Compile to dist
- `npm run start`: Run production build

## License
MIT

## Author
Built by [@Edx0n](https://github.com/Edx0n)