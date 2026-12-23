import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";

const port = 3100;
const origin = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], { stdio: "inherit" });
try {
  let ready = false;
  for (let attempt = 0; attempt < 40; attempt++) {
    if (server.exitCode !== null) throw new Error("Production server exited early");
    try {
      const response = await fetch(origin, { signal: AbortSignal.timeout(1000) });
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
    const response = await fetch(origin + path);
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
  const pdf = await fetch(origin + "/resume.pdf");
  assert.equal(pdf.status, 200);
  assert.equal((await pdf.text()).slice(0, 5), "%PDF-");
  const image = await fetch(origin + "/profile.jpg");
  assert.equal(image.status, 200);
  assert.match(image.headers.get("content-type") ?? "", /^image\//);
  const logo = await fetch(origin + "/logo.svg");
  assert.equal(logo.status, 200);
  assert.match(logo.headers.get("content-type") ?? "", /^image\//);
  console.log("PASS resume PDF, profile image, and logo");
} finally {
  if (server.exitCode === null) {
    const exited = once(server, "exit");
    server.kill();
    await exited;
  }
}
