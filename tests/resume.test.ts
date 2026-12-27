import assert from "node:assert/strict";
import { test } from "node:test";
import { findPrivateInfo } from "../scripts/private-info.mjs";
import { CATEGORY_LABELS, RESUME_DATA } from "../src/data/resume-data.ts";
import { countByCategory, matchesCategory } from "../src/lib/projects.ts";

const { work, projects, education, stats } = RESUME_DATA;

test("모든 기간은 YYYY.MM 형식이고 시작이 종료보다 늦지 않다", () => {
  for (const { start, end } of [...work, ...projects, ...education]) {
    assert.match(start, /^\d{4}\.(0[1-9]|1[0-2])$/);
    if (end === null) continue;
    assert.match(end, /^\d{4}\.(0[1-9]|1[0-2])$/);
    assert.ok(start <= end, `${start} > ${end}`);
  }
});

test("경력과 프로젝트는 최신순이다", () => {
  for (const list of [work, projects]) {
    const starts = list.map(({ start }) => start);
    assert.deepEqual(starts, [...starts].sort().reverse());
  }
});

test("분류별 건수", () => {
  assert.deepEqual(countByCategory(projects), {
    all: 28,
    salesforce: 14,
    erp: 10,
    etc: 4,
  });
  assert.equal(stats.find(({ label }) => label.includes("프로젝트"))?.value, `${projects.length}건`);
});

test("분류 필터", () => {
  assert.equal(projects.filter((p) => matchesCategory(p, "all")).length, 28);
  const erp = projects.filter((p) => matchesCategory(p, "erp"));
  assert.ok(erp.length > 0 && erp.every(({ category }) => category === "erp"));
  assert.ok(projects.every(({ category }) => category in CATEGORY_LABELS));
});

test("비공개 정보 검사는 가짜 값을 잡아내고 실제 데이터에는 걸리지 않는다", () => {
  assert.deepEqual(findPrivateInfo("010-0000-0000"), ["휴대전화 번호"]);
  assert.deepEqual(findPrivateInfo("+82 10-0000-0000"), ["휴대전화 번호"]);
  assert.deepEqual(findPrivateInfo("가나대로 100번길 1-2"), ["상세 주소"]);
  assert.deepEqual(findPrivateInfo("연봉 1,000만원"), ["연봉"]);
  assert.deepEqual(findPrivateInfo(JSON.stringify(RESUME_DATA)), []);
});
