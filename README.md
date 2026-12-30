# personal-website

글 중심의 개인 웹사이트. 의존성 없는 정적 사이트이고 Vercel로 배포한다.

## 새 글 쓰기
`posts/<slug>.md` 파일을 만들고 푸시하면 자동으로 `/blog/<slug>`에 배포된다.

```
---
title: 제목
date: 2026-12-30
---
본문. 문단은 빈 줄로 구분. ## 소제목, [링크](url), **굵게**, *기울임* 지원.
```

## 로컬 빌드
`node build.mjs` → `dist/`
