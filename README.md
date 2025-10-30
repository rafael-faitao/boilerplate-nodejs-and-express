# Node.js + Express Boilerplate

This is a basic project with a minimal Node.js + Express setup.

## About

This is part of a series of repositories inspired by things you should always know how to do without googling or AI assistance. The goal is to build muscle memory for fundamental development tasks and setups.

## What does index.js do?

The `index.js` file creates a simple Express server that:

- Sets up an Express application
- Defines a GET route at the root path (`/`) that responds with "Hello World"
- Configures middleware to parse JSON request bodies
- Creates a POST route at `/data` that echoes back the data sent in the request body
- Starts the server listening on port 3000

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the server:
   ```bash
   node index.js
   ```

3. The server will be running at `http://localhost:3000`

## Testing the Routes

- **GET /**: Visit `http://localhost:3000` in your browser to see "Hello World"
- **POST /data**: Send a POST request with JSON data to `http://localhost:3000/data`
  
  Example with curl:
  ```bash
  curl -X POST http://localhost:3000/data -H "Content-Type: application/json" -d '{"data":"Hello from POST"}'
  ```

## Dependencies

- **Express.js**: Fast, unopinionated, minimalist web framework for Node.js