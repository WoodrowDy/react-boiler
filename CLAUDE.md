# CLAUDE.md

이 저장소에서 작업할 때 따르는 규칙. 사람용 설명은 README.md, docs/ui-guide.md, docs/decisions.md.

## 명령어

명령은 모두 pnpm 으로 실행한다. 노드는 `.mise.toml` 의 24.24.0.

- 개발 서버: `pnpm start:local` (http://localhost:3000, 백엔드 nest-boiler `localhost:8080`)
- 검사: `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm format`
- 빌드: `pnpm build:dev` / `build:stg` / `build:prod`
- 작업을 끝내기 전에 `pnpm typecheck && pnpm lint && pnpm test` 를 돌린다

## 구조

- `src/routes/` 페이지. 파일 경로 = URL (TanStack Router 파일 기반). `src/routeTree.gen.ts` 는 자동 생성, 직접 고치지 않는다
- `src/features/<기능>/` 기능별 코드: `api/`(호출 함수 + queryOptions + 훅), `components/`, `types.ts`
- `src/components/ui/` shadcn/ui 공용 컴포넌트
- `src/lib/`, `src/types/` 공용 코드

## 코드 규칙

1. import 는 한 방향: `lib`, `types`, `components/ui` → `features` → `routes`. 기능끼리 서로 import 하지 않는다
2. 페이지는 조립만 한다. 데이터는 `features/*/api` 의 훅, 화면 조각은 `features/*/components`
3. barrel(`index.ts` 재수출)을 만들지 않는다. `@/` 로 파일을 직접 import 한다
4. API 함수 이름은 백엔드 컨트롤러와 같게: `getUsers`, `getUser`, `postUser`, `patchUser`, `deleteUser`
5. 응답 타입은 `src/types/api.ts` 의 `ObjectResponse<T>`(`{ row, meta }`), `ListResponse<T>`(`{ rows, count, meta }`)
6. 파일 이름 kebab-case, 컴포넌트 PascalCase
7. 목록의 페이지·필터는 URL 검색 조건으로 두고 `validateSearch` 로 검사한다

## 스타일 규칙

1. 공용 UI 가 필요하면 먼저 shadcn/ui 에 있는지 본다 (shadcn MCP 또는 https://ui.shadcn.com/docs/components). 있으면 `pnpm dlx shadcn@latest add <이름>` 으로 받는다. 직접 만들지 않는다
2. 색상·모서리는 토큰 클래스만 쓴다: `bg-primary`, `text-muted-foreground`, `border`, `rounded-lg`
   - 쓰지 않는다: `bg-[#...]`, `text-gray-500` 같은 Tailwind 기본 팔레트, `rounded-[7px]`
3. 간격·크기는 Tailwind 기본 눈금(`p-4`, `gap-2`, `w-64`)을 쓴다. 임의 값(`w-[13px]`)은 쓰지 않는다
4. 새 색이 필요하면 클래스에 값을 쓰지 말고 `src/index.css` 에 토큰을 추가한다 (`:root`, `.dark`, `@theme inline` 세 곳)
5. 위 규칙은 `src/routes/`, `src/features/` 에 적용한다. `src/components/ui/` 의 shadcn 원본은 예외다
