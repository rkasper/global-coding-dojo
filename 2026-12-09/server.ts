// Mob Timer web UI.  Run: deno task ui   then open http://localhost:8000
//
// The page imports ./mobtimer.ts directly. Browsers can't run TypeScript,
// so the server converts it to JavaScript on every request (no generated
// file to keep in sync: edit mobtimer.ts, reload the page).

export async function handler(req: Request): Promise<Response> {
  if (req.method !== "GET") return new Response("Not Found", {status: 404});

  switch (new URL(req.url).pathname) {
    case "/":
      return new Response(await Deno.readFile(new URL("./static/index.html", import.meta.url)), {
        headers: {"content-type": "text/html; charset=utf-8"},
      });
    case "/mobtimer.ts":
      return new Response(await typescriptToJavascript("./mobtimer.ts"), {
        headers: {"content-type": "text/javascript; charset=utf-8"},
      });
    default:
      return new Response("Not Found", {status: 404});
  }
}

async function typescriptToJavascript(path: string): Promise<string> {
  const file = new URL(path, import.meta.url).pathname;
  const {success, stdout, stderr} = await new Deno.Command(Deno.execPath(), {
    args: ["bundle", "-q", "--format", "esm", "--platform", "browser", file],
  }).output();
  if (!success) throw new Error(new TextDecoder().decode(stderr));
  return new TextDecoder().decode(stdout);
}

if (import.meta.main) {
  const port = Number(Deno.args[0] ?? 8000);
  Deno.serve({port}, handler);
}
