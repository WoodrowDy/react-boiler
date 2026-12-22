import { queryOptions, useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import type { ObjectResponse } from "@/types/api";
import type { UserDetail } from "../types";

/** GET /users/:id — 백엔드 UsersController.getUser 와 같은 이름 */
export async function getUser(id: number): Promise<ObjectResponse<UserDetail>> {
  const { data } = await apiClient.get<ObjectResponse<UserDetail>>(`/users/${id}`);
  return data;
}

export function getUserQueryOptions(id: number) {
  return queryOptions({
    queryKey: ["users", "detail", id],
    queryFn: () => getUser(id),
  });
}

export function useUser(id: number) {
  return useQuery(getUserQueryOptions(id));
}
