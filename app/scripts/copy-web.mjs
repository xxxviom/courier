// Копіює файли PWA з кореня репозиторію в app/www (її читає Capacitor).
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const www = join(here, "..", "www");
rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });
for (const f of ["index.html", "manifest.json", "icon-192.png", "icon-512.png", "apple-touch-icon.png"]) {
  cpSync(join(root, f), join(www, f));
}
console.log("www/ оновлено");
