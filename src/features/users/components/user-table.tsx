import { Link } from "@tanstack/react-router";
import type { UserListItem } from "../types";

type UserTableProps = {
  users: UserListItem[];
};

/** 사용자 목록 표. 데이터는 받기만 하고, 불러오는 일은 페이지(routes)가 한다 */
export function UserTable({ users }: UserTableProps) {
  if (users.length === 0) return <p className="text-muted-foreground">사용자가 없습니다.</p>;

  return (
    <table className="w-full text-sm [&_td]:px-3 [&_td]:py-2 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-medium [&_th]:text-muted-foreground">
      <thead className="border-b">
        <tr>
          <th>ID</th>
          <th>이름</th>
          <th>이메일</th>
          <th>글 수</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id} className="border-b hover:bg-muted/50">
            <td>{user.id}</td>
            <td>
              {/* to 와 params 는 타입 검사된다. 없는 경로를 쓰면 tsc 가 막는다 */}
              <Link
                to="/users/$userId"
                params={{ userId: String(user.id) }}
                className="text-primary underline-offset-4 hover:underline"
              >
                {user.name}
              </Link>
            </td>
            <td>{user.email}</td>
            <td>{user.boardCount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
