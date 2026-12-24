import assert from "node:assert/strict";
import { spawn } from "node:child_process";

const port = 3100;
const origin = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], { stdio: "inherit" });
// Subscribe immediately, so even an early exit or spawn error is observed.
let serverResult;
const serverClosed = new Promise((resolve) => {
  server.once("error", (error) => {
    serverResult = { error };
    resolve(serverResult);
  });
  server.once("exit", (code, signal) => {
    serverResult = { code, signal };
    resolve(serverResult);
  });
});

async function waitForExit(timeoutMs) {
  let timer;
  try {
    return await Promise.race([
      serverClosed,
      new Promise((resolve) => { timer = setTimeout(() => resolve(null), timeoutMs); }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

function request(path, timeoutMs = 5000) {
  // The smoke test only needs independent HTTP requests. Closing each
  // connection and consuming each body avoids leaving active requests at shutdown.
  return fetch(origin + path, {
    headers: { Connection: "close" },
    signal: AbortSignal.timeout(timeoutMs),
  });
}

try {
  let ready = false;
  for (let attempt = 0; attempt < 40; attempt++) {
    if (serverResult) throw new Error("Production server exited early", { cause: serverResult.error });
    try {
      const response = await request("/", 1000);
      await response.arrayBuffer();
      if (response.ok) { ready = true; break; }
    } catch {
      // Wait for the production server to start.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  assert(ready, "Production server did not become ready");
  for (const [path, expected] of [
    ["/", ["Backend &amp; Systems", "May 2027", "Homelab"]],
    ["/projects", ["Cyberdrive", "NMC3", "Kori.Study", "AskTemoc", "Best Use of Gemini API by MLH", "ChromaDB"]],
    ["/resume", ["Incoming Specialist Programmer", "Software Engineering Intern", "Director"]],
    ["/robots.txt", ["sitemap"]],
    ["/sitemap.xml", ["/projects", "/resume"]],
  ]) {
    const response = await request(path);
    assert.equal(response.status, 200, path);
    const body = await response.text();
    for (const keyword of expected) assert(body.includes(keyword), `${path} missing ${keyword}`);
    if (path === "/projects") {
      for (const retired of ["RagTimeAPI", "YFDashboard", "Adsett", "Adaptive Calendar Assistant", "Additional projects", "Fundthesis"]) {
        assert(!body.includes(retired), `/projects unexpectedly contains ${retired}`);
      }
    }
    console.log(`PASS ${path}`);
  }
  const pdf = await request("/resume.pdf");
  assert.equal(pdf.status, 200);
  assert.equal((await pdf.text()).slice(0, 5), "%PDF-");
  const image = await request("/profile.jpg");
  assert.equal(image.status, 200);
  assert.match(image.headers.get("content-type") ?? "", /^image\//);
  await image.arrayBuffer();
  const logo = await request("/logo.svg");
  assert.equal(logo.status, 200);
  assert.match(logo.headers.get("content-type") ?? "", /^image\//);
  await logo.arrayBuffer();
  console.log("PASS resume PDF, profile image, and logo");
} finally {
  if (!serverResult) {
    console.log("Stopping production server (SIGTERM)");
    server.kill("SIGTERM");
    const result = await waitForExit(15000);
    if (!result) {
      console.error("Production server did not exit after 15 seconds; sending SIGKILL");
      server.kill("SIGKILL");
      if (!(await waitForExit(5000))) {
        throw new Error("Production server did not exit after SIGKILL");
      }
      throw new Error("Production server required SIGKILL; smoke test shutdown failed");
    }
    if (result.error) throw result.error;
    assert(result.code === 0 || result.signal === "SIGTERM", "Production server shutdown failed");
    console.log("PASS production server shutdown");
  } else if (serverResult.error) {
    throw serverResult.error;
  } else {
    throw new Error("Production server exited before shutdown");
  }
}
