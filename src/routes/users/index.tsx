import { createFileRoute } from "@tanstack/react-router";
import { type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { useUsers } from "@/features/users/api/get-users";
import { UserTable } from "@/features/users/components/user-table";
import { getErrorMessage } from "@/lib/api-client";

// 모두 선택 항목이다. 그래서 <Link to="/users"> 처럼 조건 없이 들어와도 된다 (기본값은 아래)
type UsersSearch = {
  page?: number;
  pageSize?: number;
  nameLike?: string;
};

const DEFAULT_PAGE_SIZE = 10;

/**
 * URL: /users?page=1&pageSize=10&nameLike=홍
 * 검색 조건을 URL 에 둔다. 새로고침하거나 링크를 공유해도 같은 화면이 나온다.
 */
export const Route = createFileRoute("/users/")({
  // URL 의 문자열을 검사하고 숫자로 바꾼다. 이후 Route.useSearch() 는 이 타입으로 나온다
  validateSearch: (search: Record<string, unknown>): UsersSearch => ({
    page: search.page ? Math.max(1, Number(search.page) || 1) : undefined,
    pageSize: search.pageSize
      ? Math.min(100, Math.max(1, Number(search.pageSize) || 1))
      : undefined,
    nameLike: typeof search.nameLike === "string" && search.nameLike ? search.nameLike : undefined,
  }),
  component: UsersPage,
});

function UsersPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const page = search.page ?? 1;
  const pageSize = search.pageSize ?? DEFAULT_PAGE_SIZE;
  const { data, isPending, isError, error } = useUsers({ ...search, page, pageSize });

  const totalPages = data ? Math.max(1, Math.ceil(data.count / pageSize)) : 1;

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nameLike = new FormData(event.currentTarget).get("nameLike")?.toString().trim();
    void navigate({ search: { ...search, nameLike: nameLike || undefined, page: 1 } });
  }

  function goToPage(page: number) {
    void navigate({ search: { ...search, page } });
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">사용자</h1>

      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          name="nameLike"
          defaultValue={search.nameLike}
          placeholder="이름 검색"
          className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm"
        />
        <Button type="submit">검색</Button>
      </form>

      {isPending && <p className="text-muted-foreground">불러오는 중…</p>}
      {isError && (
        <p role="alert" className="text-destructive">
          불러오지 못했습니다: {getErrorMessage(error)}
        </p>
      )}

      {data && (
        <>
          <p className="text-sm text-muted-foreground">전체 {data.count}명</p>
          <UserTable users={data.rows} />
          <div className="flex items-center gap-2">
            <Button variant="outline" disabled={page <= 1} onClick={() => goToPage(page - 1)}>
              이전
            </Button>
            <span className="text-sm">
              {page} / {totalPages}
            </span>
            <Button
              variant="outline"
              disabled={page >= totalPages}
              onClick={() => goToPage(page + 1)}
            >
              다음
            </Button>
          </div>
        </>
      )}
    </section>
  );
}
