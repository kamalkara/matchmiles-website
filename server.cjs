/* eslint-disable @typescript-eslint/no-require-imports -- Passenger loads a CommonJS entry point. */
const { createServer } = require("node:http");
const next = require("next");

const app = next({ dev: false });
const handle = app.getRequestHandler();
const port = process.env.PORT || 3000;

app.prepare().then(() => {
  createServer((request, response) => {
    handle(request, response).catch((error) => {
      console.error("Request failed:", error);
      if (!response.headersSent) {
        response.statusCode = 500;
      }
      response.end();
    });
  }).listen(port, () => {
    console.log(`MatchMiles server listening on ${port}`);
  });
}).catch((error) => {
  console.error("Failed to start MatchMiles:", error);
  process.exitCode = 1;
});
