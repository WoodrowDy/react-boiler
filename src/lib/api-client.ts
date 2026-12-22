import axios, { isAxiosError } from "axios";
import type { ErrorResponse } from "@/types/api";

/**
 * 모든 API 호출이 쓰는 axios 인스턴스. 주소는 env 의 VITE_API_URL (envs/.env.<모드>).
 * 인증 토큰을 붙이는 일은 아직 없다 (README "아직 안 된 것").
 */
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

/** 화면에 보여줄 에러 문구. 백엔드가 보낸 message 가 있으면 그것을 쓴다. */
export function getErrorMessage(error: unknown): string {
  if (isAxiosError<ErrorResponse>(error)) {
    const message = error.response?.data?.message;
    if (typeof message === "string") return message;
    if (Array.isArray(message)) return message.join(", ");
    return error.message;
  }
  return error instanceof Error ? error.message : String(error);
}
