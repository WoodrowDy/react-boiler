import { Link } from "@tanstack/react-router";
import type { UserListItem } from "../types";

type UserTableProps = {
  users: UserListItem[];
};

/** 사용자 목록 표. 데이터는 받기만 하고, 불러오는 일은 페이지(routes)가 한다 */
export function UserTable({ users }: UserTableProps) {
  if (users.length === 0) return <p>사용자가 없습니다.</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>이름</th>
          <th>이메일</th>
          <th>글 수</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>
              {/* to 와 params 는 타입 검사된다. 없는 경로를 쓰면 tsc 가 막는다 */}
              <Link to="/users/$userId" params={{ userId: String(user.id) }}>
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
