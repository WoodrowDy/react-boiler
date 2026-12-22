import { keepPreviousData, queryOptions, useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import type { ListResponse, PaginationQuery } from "@/types/api";
import type { UserListItem } from "../types";

export type GetUsersQuery = PaginationQuery & {
  /** 이름 부분 검색 */
  nameLike?: string;
};

/** GET /users — 백엔드 UsersController.getUsers 와 같은 이름 */
export async function getUsers(query: GetUsersQuery): Promise<ListResponse<UserListItem>> {
  const { data } = await apiClient.get<ListResponse<UserListItem>>("/users", { params: query });
  return data;
}

/** 쿼리 키와 함수를 한곳에 둔다. 다른 곳에서 미리 불러오거나 무효화할 때도 이것을 쓴다 */
export function getUsersQueryOptions(query: GetUsersQuery) {
  return queryOptions({
    queryKey: ["users", "list", query],
    queryFn: () => getUsers(query),
    // 페이지를 넘기는 동안 이전 목록을 계속 보여준다 (빈 화면 깜빡임 방지)
    placeholderData: keepPreviousData,
  });
}

export function useUsers(query: GetUsersQuery) {
  return useQuery(getUsersQueryOptions(query));
}
