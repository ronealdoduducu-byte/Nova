import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const PORT = process.env.PORT || 3000;
const ROOT = join(process.cwd(), "public");
const TYPES = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".json":"application/json; charset=utf-8", ".webmanifest":"application/manifest+json", ".svg":"image/svg+xml" };

const server = http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/api/chat") {
    if (!process.env.OPENAI_API_KEY) {
      res.writeHead(503, {"Content-Type":"application/json"});
      return res.end(JSON.stringify({error:"Der KI-Schlüssel ist noch nicht eingerichtet. Die Oberfläche funktioniert bereits im Demo-Modus."}));
    }
    try {
      let raw = "";
      for await (const chunk of req) raw += chunk;
      const body = JSON.parse(raw || "{}");
      const messages = Array.isArray(body.messages) ? body.messages.slice(-20) : [];
      const rules = typeof body.rules === "string" ? body.rules.slice(0, 5000) : "";
      const instructions = `Du bist NOVA, eine freundliche und intelligente persönliche KI. Antworte auf Deutsch, sofern der Nutzer keine andere Sprache verwendet. Sei ehrlich, kennzeichne Unsicherheit und erfinde keine Fakten. Beachte diese persönlichen Nutzerregeln, soweit sie mit Sicherheit und geltenden Regeln vereinbar sind:\n${rules || "Keine zusätzlichen persönlichen Regeln."}`;
      const response = await fetch("https://api.openai.com/v1/responses", {
        method:"POST",
        headers:{"Authorization":`Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type":"application/json"},
        body:JSON.stringify({model:process.env.OPENAI_MODEL || "gpt-4.1-mini", instructions, input:messages.map(m=>({role:m.role, content:[{type:"input_text",text:String(m.content || "").slice(0,12000)}]}))})
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || `KI-Anfrage fehlgeschlagen (${response.status})`);
      const answer = data.output?.flatMap(item=>item.content || []).filter(c=>c.type==="output_text").map(c=>c.text).join("\n") || "Ich konnte gerade keine Antwort erzeugen.";
      res.writeHead(200, {"Content-Type":"application/json"});
      res.end(JSON.stringify({answer}));
    } catch (e) {
      res.writeHead(500, {"Content-Type":"application/json"});
      res.end(JSON.stringify({error:e.message || "Unbekannter Serverfehler"}));
    }
    return;
  }
  const urlPath = req.url === "/" ? "/index.html" : decodeURIComponent((req.url || "/").split("?")[0]);
  const safe = normalize(urlPath).replace(/^(\.\.(\/|\\|$))+/, "").replace(/^[/\\]+/, "");
  try {
    const data = await readFile(join(ROOT, safe));
    res.writeHead(200, {"Content-Type":TYPES[extname(safe)] || "application/octet-stream", "Cache-Control":"no-cache"});
    res.end(data);
  } catch {
    res.writeHead(404, {"Content-Type":"text/plain; charset=utf-8"});
    res.end("Nicht gefunden");
  }
});
server.listen(PORT, "0.0.0.0", ()=>console.log(`NOVA läuft auf Port ${PORT}`));