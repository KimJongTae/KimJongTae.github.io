# 이력 사이트 구현 계획

**Spec:** ../specs/2026-12-27-resume-site-design.md

- [x] `src/data/resume-data.ts`: `RESUME_DATA: ResumeData`. 테스트: 기간 형식과 순서, 분류별 건수, 비공개 정보 없음
- [x] `src/lib/projects.ts`: `matchesCategory(project, filter)`, `countByCategory(projects)`. 테스트: 전체와 분류별 결과
- [x] 화면 구성 요소와 분류 버튼, PDF 저장 버튼
- [x] `next.config.js` 정적 내보내기, `BASE_PATH`·`SITE_URL` 환경 변수, 배포 워크플로
- [x] `scripts/verify.mjs`: 빌드 결과에서 프로젝트 전체 포함, 비공개 정보 없음, 하위 경로 자산 확인

**특히 볼 점:** 분류를 고른 채 인쇄, 하위 경로 배포, 좁은 휴대폰 화면, 다크 모드, 자바스크립트가 꺼진 브라우저
