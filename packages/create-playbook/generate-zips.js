import { execSync } from "child_process";
import { mkdirSync, existsSync } from "fs";
import { resolve, join } from "path";

const rootDir = resolve(".");
const templatesDir = resolve(rootDir, "packages", "create-playbook", "templates");
const downloadsDir = resolve(rootDir, "docs", "downloads");

if (!existsSync(downloadsDir)) {
  mkdirSync(downloadsDir, { recursive: true });
}

const domains = ["software", "writing", "production", "manufacturing", "universal"];

for (const domain of domains) {
  const sourceDir = join(templatesDir, domain);
  const zipName = `${domain}-kit.zip`;
  const outZip = join(downloadsDir, zipName);

  if (existsSync(sourceDir)) {
    console.log(`Packaging ${domain} kit into ${outZip}...`);
    if (process.platform === "win32") {
      const psCmd = `Compress-Archive -Path '${sourceDir}\\*' -DestinationPath '${outZip}' -Force`;
      execSync(`powershell -NoProfile -Command "${psCmd}"`, { stdio: "inherit" });
    } else {
      execSync(`zip -r "${outZip}" .`, { cwd: sourceDir, stdio: "inherit" });
    }
  } else {
    console.warn(`Warning: Source directory for ${domain} not found at ${sourceDir}`);
  }
}

console.log("All domain ZIPs generated successfully in docs/downloads/");
