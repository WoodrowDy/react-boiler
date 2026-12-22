# 설계 결정 기록

이 보일러플레이트에서 무엇을, 왜 골랐는지 남긴다.

- 결정 하나에 **결정 / 이유 / 출처** 세 가지를 적는다
- 수치는 모두 **2026-12-22 조회** 기준이다
- 결정을 바꾸면 이 문서도 같이 고친다

## 목차

1. [빌드 도구는 Vite](#1-빌드-도구는-vite)
2. [노드 24, pnpm](#2-노드-24-pnpm)
3. [포맷은 Prettier, 설정은 nest-boiler 와 동일](#3-포맷은-prettier-설정은-nest-boiler-와-동일)
4. [로컬 모드 이름은 localhost](#4-로컬-모드-이름은-localhost)
5. [린트는 oxlint](#5-린트는-oxlint)
6. [폴더 구조는 기능 단위](#6-폴더-구조는-기능-단위)
7. [barrel 파일을 만들지 않는다](#7-barrel-파일을-만들지-않는다)
8. [라우터는 TanStack Router](#8-라우터는-tanstack-router)
9. [스타일은 Tailwind CSS 4, 컴포넌트는 shadcn/ui](#9-스타일은-tailwind-css-4-컴포넌트는-shadcnui)

---

## 1. 빌드 도구는 Vite

**결정:** `create-vite` 9.4.2 의 `react-ts` 템플릿에서 시작한다.

**이유:**

- 이전 사내 보일러플레이트는 webpack + babel 을 직접 설정했고, `build` 스크립트도 없었다
- 공식 템플릿에서 출발하면 직접 관리할 설정이 거의 없다

**출처:** https://vite.dev

---

## 2. 노드 24, pnpm

**결정:** 노드 `24.24.0` 을 `.mise.toml` 로 고정한다. 패키지 매니저는 pnpm.

**이유:**

- 백엔드 빌드 이미지(`node:24.24.0`)와 맞춘다
- Vite 8 이 노드 `^20.19.0 || >=22.12.0` 을 요구한다
- pnpm 은 nest-boiler 와 같다

**출처:** `npm view vite engines`, nest-boiler `pnpm-lock.yaml`

---

## 3. 포맷은 Prettier, 설정은 nest-boiler 와 동일

**결정:** Prettier 3. `.prettierrc` 를 nest-boiler 와 똑같이 둔다.

**이유:**

- 두 보일러플레이트의 코드 모양을 맞춘다
- oxc 쪽 포맷터 `oxfmt` 는 아직 0.84.0 (1.0 전)이라 보류한다

**출처:** nest-boiler `.prettierrc`, `npm view oxfmt version`

---

## 4. 로컬 모드 이름은 localhost

**결정:** 명령어는 `start:local`, 내부 모드와 env 파일은 `localhost` (`envs/.env.localhost`).

**이유:**

- Vite 에서 `.env.local` 은 "모든 모드에서 읽히는 개인용 파일" 로 예약된 이름이다
- 그래서 `vite --mode local` 은 다음 에러로 막힌다:
  `"local" cannot be used as a mode name because it conflicts with the .local postfix for .env files.`
- 사람이 입력하는 명령어만 nest-boiler(`start:local`)와 맞췄다

**주의:** `envs/.env.local` 을 만들면 빌드를 포함한 모든 모드에서 읽힌다. 만들지 않는다.

**출처:** 위 에러 메시지 (`vite` 8.4.4 실행 결과)

---

## 5. 린트는 oxlint

**결정:** oxlint 1.x. 설정은 `create-vite` 기본 `.oxlintrc.json` 그대로.

**이유:**

- Vite 공식 템플릿의 기본 린트가 ESLint 에서 oxlint 로 바뀌었다
- 지금 필요한 건 기본 규칙(훅 규칙 등)뿐이라 충분하다

**비교 (주간 다운로드, 2026-12-14 ~ 12-20):**

| 패키지 | 다운로드    |
| ------ | ----------- |
| eslint | 2억 2,663만 |
| oxlint | 6,132만     |

사용량은 아직 ESLint 가 약 3.7배다.

**oxlint 로 되는 것 (문서 확인):**

- typescript-eslint 의 타입 기반 규칙 62개 중 60개 (별도 백엔드 필요)
- `unicorn/filename-case`, `react/exhaustive-deps`
- ESLint flat config 변환 도구 `@oxlint/migrate`

**확인 못 한 것:**

- `no-restricted-syntax` (AST 셀렉터)
- `no-restricted-imports` 의 패턴 지원
- ESLint 플러그인을 쓰는 JS 플러그인 기능은 문서상 **alpha**

**nest-boiler 는?** ESLint 를 유지한다. `no-restricted-syntax` 로 레이어별 메서드 이름을 강제하고 있어서, 옮기려면 `@oxlint/migrate` 로 먼저 확인해야 한다.

**출처:**

- https://oxc.rs/docs/guide/usage/linter.html
- https://oxc.rs/docs/guide/usage/linter/type-aware.html
- https://oxc.rs/docs/guide/usage/linter/js-plugins.html
- https://api.npmjs.org/downloads/point/last-week/eslint (`/oxlint`)

---

## 6. 폴더 구조는 기능 단위

**결정:** nest-boiler 의 "도메인 폴더 + 한 방향 레이어" 를 React 의 **기능(feature) 단위 구조**로 옮긴다.

**대응표:**

| nest-boiler                                   | react-boiler                              |
| --------------------------------------------- | ----------------------------------------- |
| `src/domain/<name>/`                          | `src/features/<name>/`                    |
| `global/`                                     | `src/components`, `hooks`, `lib`, `utils` |
| controller → service → repository             | 공용 → features → app                     |
| 다른 도메인은 service 로만 접근               | 기능끼리 import 금지, app 에서 조합       |
| 컨트롤러 `getUsers`, `postUser`               | API 함수도 `getUsers`, `postUser`         |
| 응답 `{ row, meta }`, `{ rows, count, meta }` | 같은 모양의 응답 타입                     |

**기능 폴더 안:** `api`, `components`, `hooks`, `stores`, `types` 중 필요한 것만 만든다.

**API 파일:** 요청 하나 = 타입 + fetcher 함수 + react-query 훅. 예: `features/users/api/get-users.ts`.
쿼리 키와 함수는 TanStack Query 의 `queryOptions` 로 한곳에 둔다.

**이유:**

- 대표 예시인 bulletproof-react 가 이 구조다 (GitHub 별 36,152, 마지막 커밋 2026-05-14)
- 새로운 유행이 아니라 자리 잡은 방식이라 넘겨받는 사람이 찾아보기 쉽다

**쓰지 않은 것:** Feature-Sliced Design.
같은 생각을 6층(App → Pages → Widgets → Features → Entities → Shared)으로 엄격하게 만든 것이다.
보일러플레이트 규모에는 무겁다 (문서 저장소 별 2,432).

**강제:** 아직 안 한다. bulletproof-react 는 ESLint `import/no-restricted-paths` 를 쓰는데, oxlint 에서 되는지 확인 전이다.

**React 공식 규칙도 지킨다:** 컴포넌트와 훅은 순수 / 컴포넌트와 훅은 React 가 호출 / 훅 규칙.
훅 규칙은 oxlint `react/rules-of-hooks` 가 검사한다.

**출처:**

- https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md
- https://github.com/alan2207/bulletproof-react/blob/master/docs/api-layer.md
- https://feature-sliced.design/docs/get-started/overview
- https://tanstack.com/query/latest/docs/framework/react/guides/query-options
- https://react.dev/reference/rules

---

## 7. barrel 파일을 만들지 않는다

**결정:** `index.ts` 로 다시 내보내지 않고, 파일을 직접 import 한다.

**이유:** bulletproof-react 가 Vite 트리 셰이킹과 성능을 이유로 직접 import 를 권한다.

**주의:** 이전 사내 보일러플레이트와 cmes-server 는 barrel 을 쓴다. 습관대로 만들지 않도록 한다.

**출처:** https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md

---

## 8. 라우터는 TanStack Router

**결정:** TanStack Router 1.x, 파일 기반 라우팅 (`@tanstack/router-plugin` Vite 플러그인).

- 예시 페이지 3개(홈, 사용자 목록, 상세)를 nest-boiler 와 실제로 연결해 목록·검색·상세가 되는 것을 확인하고 확정했다 (2026-12-22)

**요즘 흐름:** 파일 기반 라우팅. `routes/` 파일 구조가 곧 URL 이 되고, 화면은 `features/` 를 가져와 조립한다.

**범위:** 배포가 `dist/` 정적 파일(SPA)이라 서버가 필요한 Next.js, TanStack Start 는 제외한다.

**이유:**

- 이 보일러플레이트는 **개인 웹 프로젝트용**이다. react-router 쪽 근거였던 "팀이 익숙하다" 가 해당하지 않는다
- 경로·파라미터·검색 조건이 타입 검사된다. 혼자 쓸 때 실수를 잡아 줄 장치가 된다
  - 실제로 적용 중에 `/users` 링크가 필수 검색 조건을 빠뜨린 것을 `tsc` 가 막았다
- 이미 고른 TanStack Query 와 같은 생태계라 문서 스타일이 같다
- 페이지 추가 = `routes/` 에 파일 추가. 라우트 목록은 플러그인이 `routeTree.gen.ts` 로 만든다

**비교:**

|               | TanStack Router                 | react-router 8                                                |
| ------------- | ------------------------------- | ------------------------------------------------------------- |
| 최신 버전     | 1.171.0                         | 8.5.5 (8.0.0 은 2026-06-17)                                   |
| 주간 다운로드 | 3,450만                         | 8,561만                                                       |
| GitHub 별     | 15,482                          | 56,673                                                        |
| 장점          | Query 와 같은 생태계, 타입 검사 | 사용량 2.5배, 자료가 많다                                     |
| 참고          | Vite 플러그인 주간 2,710만      | `react-router-dom` 은 7.18.8 에서 멈춤. React `>=19.2.7` 요구 |

- 이전 사내 보일러플레이트는 `react-router-dom` v6 이었다. 어느 쪽으로 가든 새로 배운다
- react-router 8 에서 무엇이 바뀌었는지는 확인하지 못했다

참고 (주간 다운로드): `next` 9,572만, `@tanstack/react-start` 1,774만.

**감수할 점:**

- 파일 이름 규칙: `__root.tsx` (틀), `index.tsx` (그 폴더의 기본 페이지), `$userId.tsx` (경로 파라미터)
- `routeTree.gen.ts` 는 자동 생성이지만 **커밋한다.** 없으면 새로 받은 직후 `pnpm typecheck` 가 실패한다 (빌드 스크립트가 `tsc -b` 를 먼저 돌리기 때문)
- 라우트 파일은 `Route` 상수와 페이지 컴포넌트를 한 파일에 둔다. 그래서 `src/routes/**` 에서만 oxlint `react/only-export-components` 를 껐다 (`.oxlintrc.json` overrides)

**출처:**

- https://tanstack.com/router/latest
- https://api.npmjs.org/downloads/point/last-week/ (패키지별)
- GitHub API (`TanStack/router`, `remix-run/react-router`)
- `npm view react-router time`, `npm view react-router@8.5.5 peerDependencies`

## 9. 스타일은 Tailwind CSS 4, 컴포넌트는 shadcn/ui

**결정:**

- 스타일: Tailwind CSS 4 (`@tailwindcss/vite` 플러그인)
- 컴포넌트: shadcn/ui. Base UI 기반, `base-nova` 스타일, `neutral` 색 (`components.json`)
- 색상·모서리는 `src/index.css` 의 토큰만 쓴다. 쓰는 법은 [ui-guide.md](ui-guide.md)

**두 가지의 관계:** 대체 관계가 아니다. Tailwind 는 스타일을 쓰는 방법과 토큰이고, shadcn/ui 는 그 위에서 Tailwind 로 만든 컴포넌트 소스를 복사해 주는 도구다.

**이유:**

- 목표가 "색상·사이즈를 토큰으로 정하고, 사람과 AI 가 그 토큰으로 만든 컴포넌트만 쓰게 하기" 였다
  - Tailwind 만으로는 토큰까지만 생긴다. 버튼·모달은 직접 만들어야 한다
  - shadcn/ui 는 토큰 이름 규칙(`primary` / `primary-foreground` 같은 배경·글자 짝)과 그 토큰을 쓰는 컴포넌트를 함께 준다
- shadcn/ui 는 원칙 중 하나로 "AI-Ready" 를 둔다. 코드가 내 저장소에 있어서 AI 가 읽고 같은 방식으로 만든다. MCP 서버로 Claude Code 가 컴포넌트를 찾아 설치한다
- 직접 다듬은 컴포넌트를 레지스트리로 올려 다음 프로젝트에서 받아 쓸 수 있다 (아직 안 함)
- Tailwind 4 는 Vite 8 을 공식 지원한다 (`@tailwindcss/vite` 4.3.5 peer: `vite ^5 ~ ^8`)

**비교 (주간 다운로드):**

| 스타일              | 최신    | 주간     |
| ------------------- | ------- | -------- |
| `tailwindcss`       | 4.3.5   | 2억 51만 |
| `sass`              | 2.3.0   | 4,857만  |
| `@emotion/react`    | 11.14.0 | 3,086만  |
| `styled-components` | 6.7.0   | 1,580만  |

- CSS Modules 는 Vite 기본 기능이라 설치가 필요 없다. 일반 CSS 를 직접 쓰고 싶다면 이쪽이다
- 이전 사내 보일러플레이트는 Emotion 이었다

| shadcn 기반 라이브러리 (`init -b`) | 주간    |
| ---------------------------------- | ------- |
| `@base-ui/react` (선택)            | 3,598만 |
| `radix-ui`                         | 3,153만 |
| `react-aria-components`            | 899만   |

- init 기본값이 무엇인지는 문서에 없어서 `-b base` 로 명시했다. shadcn 문서의 컴포넌트 페이지가 Base UI 탭을 맨 앞에 둔다

**감수할 점:**

- `components.json` 의 `style` 과 `baseColor` 는 init 뒤에 바꿀 수 없다 (shadcn 문서)
- shadcn 컴포넌트 파일은 컴포넌트와 `buttonVariants` 같은 함수를 같이 내보낸다. 그래서 `src/components/ui/**` 에서도 oxlint `react/only-export-components` 를 껐다
- shadcn 원본은 세미콜론이 없다. 받은 뒤 Prettier 가 맞춘다
- shadcn CLI 는 경로 별칭을 `tsconfig.json` 의 `paths` 로 받친다. 그래서 `tsconfig.json` 과 `tsconfig.app.json` 둘 다에 `@/*` 를 넣었다
- init 이 추가한 것: `@base-ui/react`, `class-variance-authority`, `cn`(shadcn 이 관리하는 클래스 병합 패키지, clsx + tailwind-merge 대체), `lucide-react`(아이콘), `tw-animate-css`, `@fontsource-variable/geist`(글꼴), `shadcn`(devDependency, `shadcn/tailwind.css` 제공)

**출처:**

- https://tailwindcss.com/docs/theme (`@theme`, 테마 변수가 CSS 변수로도 생성됨)
- https://ui.shadcn.com/docs (원칙, AI-Ready)
- https://ui.shadcn.com/docs/installation/vite
- https://ui.shadcn.com/docs/theming (토큰 목록, 배경·글자 짝, `--radius` 배수)
- https://ui.shadcn.com/docs/components-json
- https://ui.shadcn.com/docs/cli
- https://ui.shadcn.com/docs/mcp
- https://ui.shadcn.com/docs/registry
- https://help.figma.com/hc/en-us/articles/23920389749655-Code-Connect
- https://api.npmjs.org/downloads/point/last-week/ (패키지별)
