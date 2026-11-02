# 나의 사역 DNA 찾기

사역팀 매칭 테스트 웹 애플리케이션입니다.

- 배포: https://ministry-match.notish.cloud (Cloudflare Workers)
- 스택: [vinext](https://github.com/cloudflare/vinext) (Vite 기반 Next.js App Router) + Cloudflare D1

## 시작하기

```bash
npm install
npm run db:migrate:local   # 로컬 D1에 테이블 생성 (최초 1회)
npm run dev
```

## 배포

`cf` CLI 로그인(`npx cf auth login`)이 필요합니다.

```bash
npm run db:migrate   # 원격 D1 마이그레이션 (migrations/ 변경 시)
npm run deploy
```
