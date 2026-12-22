import fs from "node:fs";
import path from "node:path";

const filesToCopy = [
    "server.js",
    "sum.js",
    "package.json",
    "package-lock.json",
    "web.config"
];

const distFolder = "dist";

fs.rmSync(distFolder, { recursive: true, force: true });
fs.mkdirSync(distFolder, { recursive: true });

for (const file of filesToCopy) {
    if (fs.existsSync(file)) {
        fs.copyFileSync(
            file,
            path.join(distFolder, file)
        );
    }
}

fs.cpSync("public", path.join(distFolder, "public"), {
    recursive: true
});

console.log("Build completed successfully.");