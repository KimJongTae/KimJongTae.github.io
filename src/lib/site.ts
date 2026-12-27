/** 배포 주소. GitHub Actions가 빌드할 때 넣어 준다. */
export const SITE_URL = `${(process.env.SITE_URL || "http://localhost:3000").replace(/\/+$/, "")}/`;
