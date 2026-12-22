import { Link, createFileRoute } from "@tanstack/react-router";
import { useUser } from "@/features/users/api/get-user";
import { getErrorMessage } from "@/lib/api-client";

/** URL: /users/123 — 파일 이름의 $userId 가 경로 파라미터가 된다 */
export const Route = createFileRoute("/users/$userId")({
  component: UserDetailPage,
});

function UserDetailPage() {
  const { userId } = Route.useParams();
  const { data, isPending, isError, error } = useUser(Number(userId));

  return (
    <section>
      <Link to="/users">← 목록</Link>

      {isPending && <p>불러오는 중…</p>}
      {isError && <p role="alert">불러오지 못했습니다: {getErrorMessage(error)}</p>}

      {data && (
        <dl>
          <dt>이름</dt>
          <dd>{data.row.name}</dd>
          <dt>이메일</dt>
          <dd>{data.row.email}</dd>
          <dt>휴대폰</dt>
          <dd>{data.row.phone}</dd>
          <dt>글 수</dt>
          <dd>{data.row.boardCount}</dd>
          <dt>가입일</dt>
          <dd>{new Date(data.row.createdAt).toLocaleString("ko-KR")}</dd>
        </dl>
      )}
    </section>
  );
}
