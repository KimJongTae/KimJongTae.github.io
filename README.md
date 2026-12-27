# 김종태 이력 사이트

[BartoszJarocki/cv](https://github.com/BartoszJarocki/cv)(MIT)를 바탕으로 만든 한 페이지 이력서입니다.

## 내용 고치기

1. [`src/data/resume-data.ts`](src/data/resume-data.ts)를 고칩니다. 사진은 `src/data/avatar.jpg`를 바꿉니다.
2. `main` 브랜치에 올리면 GitHub Actions가 검사한 뒤 자동으로 배포합니다.

프로젝트를 추가할 때는 `category`를 `salesforce`, `erp`, `etc` 중에서 고르고, `stats`의 건수와 `tests/resume.test.ts`의 건수도 함께 고칩니다.

이 저장소는 공개되므로 전화번호, 주소, 생년월일, 연봉은 넣지 마세요. 배포 전 검사에서 이런 형태가 발견되면 배포가 멈춥니다.

## 내 컴퓨터에서 보기

Node.js 22.18 이상이 필요합니다.

```bash
npm install
npm run dev
```

http://localhost:3000 을 엽니다.
