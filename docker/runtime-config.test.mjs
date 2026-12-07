import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, existsSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";
import vm from "node:vm";
const root = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  "..",
);
for (const repo of ["frontend"]) {
  test(`${repo}: public runtime URLs are safely encoded and injection rejected`, () => {
    const dir = mkdtempSync(path.join(tmpdir(), "zivo-runtime-"));
    try {
      const script = path.join(root, "docker/40-runtime-config.sh");
      let r = spawnSync("sh", [script], {
        env: {
          ...process.env,
          ZIVO_HTML_ROOT: dir,
          PUBLIC_API_URL: "https://api.staging.example.com",
          PUBLIC_WIDGET_URL: "https://widget.staging.example.com",
          PUBLIC_DASHBOARD_URL: "https://dashboard.staging.example.com",
          PUBLIC_DEMO_CONTACT_URL: "https://booking.example.com/zivo/demo",
        },
        encoding: "utf8",
      });
      assert.equal(r.status, 0, r.stderr);
      const context = { window: {} };
      vm.runInNewContext(
        readFileSync(path.join(dir, "runtime-config.js"), "utf8"),
        context,
      );
      assert.equal(
        context.window.__ZIVO_CONFIG__.apiUrl,
        "https://api.staging.example.com",
      );
      assert.equal(
        context.window.__ZIVO_CONFIG__.demoContactUrl,
        "https://booking.example.com/zivo/demo",
      );
      for (const value of [
        'https://x/";alert(1)//',
        "https://user:secret@example.com",
        "https://x/?secret=abc",
        "javascript:alert(1)",
      ]) {
        for (const key of ["PUBLIC_API_URL", "PUBLIC_DEMO_CONTACT_URL"]) {
          r = spawnSync("sh", [script], {
            env: { ...process.env, ZIVO_HTML_ROOT: dir, [key]: value },
            encoding: "utf8",
          });
          assert.notEqual(r.status, 0);
          assert.doesNotMatch(r.stderr, /secret=abc|user:secret/);
        }
      }
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
}
test("runtime demo links select the configured staging harness", () => {
  const source = readFileSync(path.join(root, "src/App.vue"), "utf8");
  const line = source
    .split("\n")
    .find((line) => line.startsWith("const testProductUrl ="));
  const context = {
    window: {
      __ZIVO_CONFIG__: { widgetUrl: "https://widget.staging.example.com/" },
    },
    result: null,
  };
  vm.runInNewContext(
    line
      .replace("const testProductUrl =", "result =")
      .replaceAll("import.meta.env", "({})"),
    context,
  );
  assert.equal(
    context.result,
    "https://widget.staging.example.com/staging.html",
  );
});

test("container refuses missing required public configuration", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "zivo-required-"));
  try {
    const env = {
      ...process.env,
      ZIVO_HTML_ROOT: dir,
      ZIVO_RUNTIME_TARGET: "landing",
      PUBLIC_API_URL: "",
      PUBLIC_WIDGET_URL: "",
      PUBLIC_DASHBOARD_URL: "",
    };
    const r = spawnSync(
      "sh",
      [path.join(root, "docker/40-runtime-config.sh")],
      { env, encoding: "utf8" },
    );
    assert.notEqual(r.status, 0);
    assert.equal(existsSync(path.join(dir, "runtime-config.js")), false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
