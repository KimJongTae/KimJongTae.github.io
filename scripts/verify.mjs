// `npm run build` 결과(out/)를 검사한다.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { RESUME_DATA } from "../src/data/resume-data.ts";
import { findPrivateInfo } from "./private-info.mjs";

const out = new URL("../out/", import.meta.url);
const base = process.env.BASE_PATH ?? "";
const html = readFileSync(new URL("index.html", out), "utf8");
const problems = [];

const count = html.match(/<li [^>]*data-project=/g)?.length ?? 0;
if (count !== RESUME_DATA.projects.length) {
  problems.push(`프로젝트 ${RESUME_DATA.projects.length}건 중 ${count}건만 있음`);
}
if (/data-filtered-out="true"/.test(html)) {
  problems.push("처음부터 숨겨진 프로젝트가 있음");
}

for (const file of readdirSync(out, { recursive: true })) {
  if (!/\.(html|txt|xml|js|json)$/.test(file)) continue;
  // 스크립트 묶음에는 숫자열이 많아 우리 데이터가 든 파일만 본다.
  const text = readFileSync(new URL(file, out), "utf8");
  if (file.endsWith(".js") && !text.includes(RESUME_DATA.name)) continue;
  const found = findPrivateInfo(text);
  if (found.length > 0) problems.push(`${file}: ${found.join(", ")}`);
}

// Next.js가 넣는 <link rel="preconnect" href="/">는 파일 링크가 아니다.
const assets = [
  ...html.replace(/<link rel="preconnect"[^>]*>/g, "").matchAll(/(?:src|href)="(\/[^"]*)"/g),
].map(([, u]) => u);
if (assets.length === 0) problems.push("자산 링크를 찾지 못함");
for (const asset of new Set(assets)) {
  const path = asset.split(/[?#]/)[0];
  if (!path.startsWith(`${base}/`)) {
    problems.push(`하위 경로가 빠진 자산: ${asset}`);
  } else if (!existsSync(new URL(`.${path.slice(base.length)}`, out))) {
    problems.push(`없는 자산: ${asset}`);
  }
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`확인 완료: 프로젝트 ${count}건, 자산 ${new Set(assets).size}개, 비공개 정보 없음`);
