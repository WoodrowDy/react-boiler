# react-boiler

React + TypeScript + Vite 보일러플레이트. 패키지 매니저는 **pnpm**, 노드는 **24.24.0** (`.mise.toml`).

## 시작

```bash
mise install                                    # .mise.toml 의 노드 24.24.0
pnpm install
cp envs/.env.localhost.example envs/.env.localhost
pnpm start:local                                # http://localhost:3000
```

## 명령어

모든 `start:*` 는 이 프론트를 `http://localhost:3000` 에 띄운다. 차이는 화면이 호출하는 **API 서버**(`VITE_API_URL`)뿐이다.

| 명령어                                        | 하는 일                                                | 읽는 env 파일                              |
| --------------------------------------------- | ------------------------------------------------------ | ------------------------------------------ |
| `pnpm start:local`                            | 프론트 실행, API는 내 PC 백엔드(`localhost:8080`) 호출 | `envs/.env.localhost`                      |
| `pnpm start:dev` / `start:stg` / `start:prod` | 프론트 실행, API는 개발 / 스테이지 / 운영 서버 호출    | `envs/.env.dev` / `.env.stg` / `.env.prod` |
| `pnpm build:dev` / `build:stg` / `build:prod` | 타입체크 후 빌드, 결과물은 `dist/`                     | `envs/.env.dev` / `.env.stg` / `.env.prod` |
| `pnpm typecheck`                              | `tsc -b`                                               |                                            |
| `pnpm lint`                                   | oxlint (`.oxlintrc.json`)                              |                                            |
| `pnpm test` / `test:watch`                    | Vitest (jsdom)                                         |                                            |
| `pnpm format`                                 | Prettier                                               |                                            |

git 훅 (husky):

- pre-commit: staged 파일에 `oxlint --fix` + `prettier --write` (lint-staged)
- pre-push: `pnpm typecheck && pnpm lint && pnpm test`. 급할 때는 `git push --no-verify` 로 건너뛴다.

## 환경

환경은 **로컬 / 개발 / 스테이지 / 운영** 네 가지이고, env 파일은 nest-boiler 와 같이 `envs/` 에 모은다.

- 커밋하는 것: `envs/.env.<이름>.example`
- 커밋하지 않는 것: 실제 값이 든 `envs/.env.<이름>` (`.gitignore`)
- 브라우저 코드에서 읽을 수 있는 키는 `VITE_` 로 시작하는 것뿐이다. 키를 추가하면 `src/env.d.ts` 타입도 같이 고친다.

### 로컬 모드 이름이 `local` 이 아니라 `localhost` 인 이유

Vite 에서 `.env.local` 은 "모든 모드에서 읽히는 개인용 덮어쓰기 파일" 이라는 예약된 이름이다. 그래서 `vite --mode local` 은
`"local" cannot be used as a mode name because it conflicts with the .local postfix for .env files.` 에러로 막힌다.

사람이 입력하는 명령어는 nest-boiler(`start:local`)와 같게 `start:local` 로 두고, 내부 모드 이름과 env 파일만 `localhost` 로 했다.

주의: 같은 이유로 `envs/.env.local` 파일을 만들면 **빌드를 포함한 모든 모드에서** 읽힌다. 이 파일은 만들지 않는다.
