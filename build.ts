import { $ } from "bun";
import { build } from "bun";

async function runBuild() {
  console.log("Building frontend...");
  const result = await build({
    entrypoints: ["./frontend/main.tsx"],
    outdir: "./public",
    minify: true,
  });
  if (result.success) {
    console.log("Build succeeded!");
    // copy index.html
    await $`cp ./frontend/index.html ./public/index.html`;
    await $`cp ./frontend/index.css ./public/index.css`;
  } else {
    console.error("Build failed:", result.logs);
  }
}

runBuild();
