# UI 가이드: 색상·사이즈 토큰과 컴포넌트

이 문서만 따라 하면 화면 스타일을 바꾸고, 컴포넌트를 추가하고, AI·Figma 와 맞출 수 있다.
왜 이 방식을 골랐는지는 [decisions.md 9번](decisions.md#9-스타일은-tailwind-css-4-컴포넌트는-shadcnui).

## 한눈에 보기

세 겹으로 되어 있다. 아래 겹을 바꾸면 위 겹이 따라 바뀐다.

| 겹          | 무엇                                        | 어디                           |
| ----------- | ------------------------------------------- | ------------------------------ |
| 1. 토큰     | 색상·모서리 값에 붙인 이름 (`--primary` 등) | `src/index.css`                |
| 2. 컴포넌트 | 토큰으로 만든 버튼 등 (shadcn/ui 에서 받음) | `src/components/ui/`           |
| 3. 화면     | 컴포넌트와 토큰 클래스로 조립한 페이지      | `src/routes/`, `src/features/` |

- **Tailwind CSS** 는 스타일을 쓰는 방법이다. `bg-primary`, `p-4` 같은 클래스를 붙인다
- **shadcn/ui** 는 Tailwind 로 만든 컴포넌트의 **소스 코드를 내 프로젝트에 복사**해 주는 도구다. 패키지가 아니라 내 코드가 되므로 마음대로 고친다

## 1. 색상·사이즈 바꾸기

### 색상

`src/index.css` 의 `:root`(라이트)와 `.dark`(다크)에 있다. **이 값만 고친다.**

```css
:root {
  --primary: oklch(0.205 0 0); /* 주요 버튼 배경, 링크 */
  --primary-foreground: oklch(0.985 0 0); /* 그 위 글자 */
}
```

- 토큰은 **배경 / 글자 짝**이다. `primary` 를 바꾸면 `primary-foreground` 도 읽히는지 같이 본다
- 값은 `oklch(밝기 채도 색상)` 형식이다. 브라우저 개발자 도구 색 선택기에서 바로 만들 수 있다
- `@theme inline { ... }` 블록은 토큰을 Tailwind 클래스로 연결하는 곳이다. **새 토큰을 만들 때만** 고친다

주요 토큰:

| 토큰                             | 쓰는 곳                            | 클래스 예                          |
| -------------------------------- | ---------------------------------- | ---------------------------------- |
| `background` / `foreground`      | 페이지 배경 / 기본 글자            | `bg-background`, `text-foreground` |
| `primary` / `primary-foreground` | 주요 버튼, 링크                    | `bg-primary`, `text-primary`       |
| `muted` / `muted-foreground`     | 흐린 배경 / 보조 글자 (설명, 개수) | `text-muted-foreground`            |
| `destructive`                    | 삭제, 에러                         | `text-destructive`                 |
| `border`, `input`, `ring`        | 테두리, 입력칸 테두리, 포커스 링   | `border`, `border-input`           |

나머지(`card`, `popover`, `secondary`, `accent`, `chart-*`, `sidebar-*`)도 같은 방식이다.

### 사이즈

| 무엇      | 바꾸는 곳                                       | 효과                                                       |
| --------- | ----------------------------------------------- | ---------------------------------------------------------- |
| 모서리    | `src/index.css` 의 `--radius` (지금 `0.625rem`) | `rounded-sm` ~ `rounded-4xl` 이 이 값의 배수로 같이 바뀐다 |
| 간격      | Tailwind 기본 눈금. 한 칸 = `0.25rem`(4px)      | `p-4` = 16px, `gap-2` = 8px                                |
| 글자 크기 | Tailwind 기본 (`text-sm`, `text-2xl` …)         |                                                            |
| 글꼴      | `src/index.css` 의 `--font-sans` (지금 Geist)   |                                                            |

간격이나 글자 크기 눈금 자체를 바꾸려면 `@theme { --spacing: ...; --text-sm: ...; }` 을 추가한다.

### 다크 모드

토큰은 준비되어 있다 (`.dark` 블록). `<html class="dark">` 가 되면 다크 값이 적용된다.
**켜고 끄는 버튼은 아직 없다.**

## 2. 컴포넌트 추가하기

```bash
pnpm dlx shadcn@latest add dialog
```

- 파일이 `src/components/ui/dialog.tsx` 에 생긴다. 필요한 패키지도 같이 설치된다
- 목록: https://ui.shadcn.com/docs/components
- 받은 파일은 **내 코드**다. 모양을 바꾸려면 그 파일의 클래스를 고친다
- 받은 직후 파일은 Prettier 모양이 아니다. 커밋할 때 lint-staged 가 맞춰 준다 (바로 맞추려면 `pnpm format`)
- 이 저장소 설정: Base UI 기반, `base-nova` 스타일, `neutral` 색 (`components.json`). **style 과 색 계열은 init 뒤에 바꿀 수 없다**

## 3. 페이지에서 쓰기

`src/routes/users/index.tsx` 가 실제 예시다.

```tsx
import { Button } from "@/components/ui/button";

<Button type="submit">검색</Button>
<Button variant="outline" disabled={page <= 1}>이전</Button>
<p className="text-sm text-muted-foreground">전체 {count}명</p>
<p role="alert" className="text-destructive">불러오지 못했습니다</p>
```

**규칙: 색상·모서리는 토큰 클래스만 쓴다.**

- ✅ `bg-primary`, `text-muted-foreground`, `rounded-lg`, `border`
- ❌ `bg-[#3b82f6]`, `text-gray-500`, `rounded-[7px]`
- 이유: 토큰을 안 거친 값은 `--primary` 를 바꿔도 따라 바뀌지 않는다. 다크 모드에서도 그대로 남는다
- 간격·크기는 Tailwind 눈금(`p-4`, `w-64`)을 쓴다. `w-[13px]` 같은 임의 값은 쓰지 않는다
- 예외: `src/components/ui/` 안의 shadcn 원본에는 임의 값이 일부 있다. 그 안은 토큰을 기반으로 계산한 값이라 그대로 둔다
- 린트로 강제하지 않는다. 이 문서와 `CLAUDE.md` 의 규칙이다

## 4. AI 와 맞추기

**→ `CLAUDE.md`:** 저장소 루트에 있다. Claude Code 가 세션마다 자동으로 읽는다. 위 규칙이 적혀 있어서, "모달 추가해 줘" 라고 하면 shadcn 컴포넌트를 받고 토큰 클래스로 만든다.

**→ shadcn MCP:** `.mcp.json` 에 등록되어 있다. Claude Code 가 shadcn 컴포넌트 목록을 찾아보고 설치할 수 있다.

- 처음 쓸 때 Claude Code 를 이 폴더에서 열고 `/mcp` 를 입력해 `shadcn` 이 **Connected** 인지 본다
- `npx` 로 뜬다. 노드가 낮은 버전(예: 16)으로 잡히면 실패할 수 있다. 이 폴더의 `.mise.toml` 은 24.24.0 이다

## 5. Figma 와 맞추기 (디자이너와 협업할 때)

디자이너가 Figma **Variables** 에 같은 이름을 쓰면, 시안의 값을 그대로 `src/index.css` 로 옮길 수 있다.

| Figma 변수 (제안 이름)     | 코드                   | 클래스                    |
| -------------------------- | ---------------------- | ------------------------- |
| `color/primary`            | `--primary`            | `bg-primary`              |
| `color/primary-foreground` | `--primary-foreground` | `text-primary-foreground` |
| `color/muted-foreground`   | `--muted-foreground`   | `text-muted-foreground`   |
| `radius/base`              | `--radius`             | `rounded-lg`              |
| 라이트 / 다크 **모드**     | `:root` / `.dark`      |                           |

- 간격과 글자 크기는 Figma 에서도 4px 눈금, Tailwind 글자 크기에 맞춰 달라고 한다
- 더 나아가면 Figma **Code Connect** 로 Figma 컴포넌트와 `src/components/ui/` 를 연결할 수 있다. Professional 이상 플랜과 Full 또는 Dev 좌석이 필요하다 (아직 안 함)
