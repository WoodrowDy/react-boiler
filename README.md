# react-boiler

React 19 + TypeScript + Vite 보일러플레이트.

- 노드 **24.24.0** (`.mise.toml`), 패키지 매니저 **pnpm**
- 스타일과 컴포넌트 쓰는 법은 [docs/ui-guide.md](docs/ui-guide.md)
- 왜 이렇게 골랐는지는 [docs/decisions.md](docs/decisions.md)

## 처음 시작

```bash
mise install                                        # 노드 24.24.0 설치
pnpm install
cp envs/.env.localhost.example envs/.env.localhost  # 로컬 env 만들기
pnpm start:local                                    # http://localhost:3000
```

## 명령어

### 실행

모든 `start:*` 는 이 프론트를 `http://localhost:3000` 에 띄운다.
다른 건 **화면이 호출하는 API 서버**뿐이다.

| 명령어             | 호출하는 API                    | env 파일              |
| ------------------ | ------------------------------- | --------------------- |
| `pnpm start:local` | 내 PC 백엔드 (`localhost:8080`) | `envs/.env.localhost` |
| `pnpm start:dev`   | 개발 서버                       | `envs/.env.dev`       |
| `pnpm start:stg`   | 스테이지 서버                   | `envs/.env.stg`       |
| `pnpm start:prod`  | 운영 서버                       | `envs/.env.prod`      |

### 빌드

타입체크 후 빌드한다. 결과물은 `dist/`.

| 명령어            | env 파일         |
| ----------------- | ---------------- |
| `pnpm build:dev`  | `envs/.env.dev`  |
| `pnpm build:stg`  | `envs/.env.stg`  |
| `pnpm build:prod` | `envs/.env.prod` |

### 검사

| 명령어            | 하는 일              |
| ----------------- | -------------------- |
| `pnpm typecheck`  | 타입 검사 (`tsc -b`) |
| `pnpm lint`       | 린트 (oxlint)        |
| `pnpm test`       | 테스트 1회 (Vitest)  |
| `pnpm test:watch` | 테스트 감시 모드     |
| `pnpm format`     | 포맷 (Prettier)      |

### git 훅

커밋과 push 때 자동으로 돈다 (husky).

- **커밋 전:** 바뀐 파일에 `oxlint --fix` + `prettier --write`
- **push 전:** `pnpm typecheck && pnpm lint && pnpm test`
  - 급할 때만 `git push --no-verify` 로 건너뛴다

## 환경 변수

환경은 **로컬 / 개발 / 스테이지 / 운영** 네 가지다. 파일은 모두 `envs/` 에 있다.

- **커밋한다:** `envs/.env.<이름>.example` (키 목록 견본)
- **커밋하지 않는다:** 실제 값이 든 `envs/.env.<이름>`
- **`VITE_` 로 시작하는 키만** 브라우저 코드에서 읽힌다
- 키를 추가하면 `src/env.d.ts` 타입도 같이 고친다

> ⚠ `envs/.env.local` 은 만들지 않는다.
> Vite 는 이 파일을 **빌드를 포함한 모든 모드에서** 읽는다.
> 로컬용 파일 이름이 `.env.localhost` 인 이유도 이것이다 ([decisions.md 4번](docs/decisions.md#4-로컬-모드-이름은-localhost)).

## 폴더 구조

```
components.json         shadcn/ui 설정
.mcp.json               Claude Code 용 shadcn MCP 서버
CLAUDE.md               Claude Code 가 자동으로 읽는 작업 규칙
src/
  main.tsx              앱 시작점. QueryClient, 라우터 연결
  index.css             Tailwind + 색상·모서리 토큰 (docs/ui-guide.md)
  routeTree.gen.ts      자동 생성 (routes/ 를 읽어 Vite 플러그인이 만든다). 직접 고치지 않는다
  routes/               페이지. 파일 경로 = URL
    __root.tsx          모든 페이지를 감싸는 틀 (메뉴, devtools)
    index.tsx           /
    users/index.tsx     /users
    users/$userId.tsx   /users/123  ($ 로 시작하면 경로 파라미터)
  features/             기능별 코드
    users/
      api/get-users.ts  GET /users: 호출 함수 + 쿼리 옵션 + 훅
      api/get-user.ts   GET /users/:id
      components/       이 기능의 화면 조각
      types.ts          백엔드 응답 필드 타입
  components/ui/        shadcn/ui 에서 받은 공용 컴포넌트 (button 등)
  lib/api-client.ts     axios 인스턴스, 에러 문구 꺼내기
  lib/utils.ts          cn(): 클래스 합치기
  types/api.ts          백엔드 공통 응답 모양 ({ row, meta }, { rows, count, meta })
```

예시 화면(홈, 사용자 목록, 사용자 상세)은 nest-boiler 의 `GET /users`, `GET /users/:id` 를 호출한다.
nest-boiler 를 `localhost:8080` 에 띄우고 `pnpm start:local` 로 확인한다.

### 페이지 하나 추가하기 (예: 게시글 목록)

1. `src/features/boards/types.ts` 에 백엔드 응답 필드 타입
2. `src/features/boards/api/get-boards.ts` 에 `getBoards` + `getBoardsQueryOptions` + `useBoards` (`get-users.ts` 복사)
3. `src/routes/boards/index.tsx` 를 만들고 `createFileRoute("/boards/")` 로 시작
4. `pnpm start:local` 이 떠 있으면 `routeTree.gen.ts` 가 자동으로 갱신된다. `<Link to="/boards">` 가 타입 검사된다

## 코드 규칙

근거는 [decisions.md 6·7번](docs/decisions.md#6-폴더-구조는-기능-단위).

1. **기능 단위로 묶는다.** 기능별 코드는 `src/features/<기능>/` 에 둔다.
2. **import 는 한 방향.** 공용(`lib`, `types`) → `features` → `routes`. 기능끼리는 서로 import 하지 않는다.
3. **페이지(`routes/`)는 얇게.** 데이터 불러오기는 `features/*/api` 의 훅, 화면 조각은 `features/*/components` 에서 가져와 조립만 한다.
4. **barrel(`index.ts` 재수출)을 만들지 않는다.** 파일을 직접 import 한다 (`@/` = `src/`).
5. **API 함수 이름은 백엔드 컨트롤러와 같게.** `getUsers`, `postUser`, `patchUser`, `deleteUser`.
6. **파일 이름은 kebab-case** (`user-table.tsx`), 컴포넌트 이름은 PascalCase (`UserTable`).
7. **검색 조건은 URL 에 둔다.** 목록의 페이지·필터는 `validateSearch` 로 검사한다 (`routes/users/index.tsx`).
8. **React 공식 규칙을 지킨다.** 컴포넌트와 훅은 순수하게, 훅은 최상위에서만 호출.
9. **색상·모서리는 토큰 클래스만 쓴다.** `bg-primary` ✅, `bg-[#3b82f6]` ❌ ([ui-guide.md 3번](docs/ui-guide.md#3-페이지에서-쓰기)).
10. **공용 UI 컴포넌트는 shadcn/ui 로 받는다.** `pnpm dlx shadcn@latest add <이름>` → `src/components/ui/`.

## 아직 안 된 것

- 인증 없음: API 호출에 토큰을 붙이지 않는다. 로그인, 토큰 갱신, 로그인 필요한 페이지 막기 모두 아직이다
- 공용 컴포넌트는 `button` 하나뿐이다. 모달, 입력 폼은 shadcn/ui 로 받을 예정이다
- 다크 모드 토큰은 있지만 켜고 끄는 버튼이 없다
- 코드 규칙 1~4, 6, 9 는 린트로 강제하지 않는다 (문서 규칙)
