import { AxiosError, AxiosHeaders, type AxiosResponse } from "axios";
import { describe, expect, it } from "vitest";
import type { ErrorResponse } from "@/types/api";
import { getErrorMessage } from "./api-client";

function axiosErrorWith(data: Partial<ErrorResponse>): AxiosError {
  const config = { headers: new AxiosHeaders() };
  const response = { data, status: 400, statusText: "", headers: {}, config } as AxiosResponse;
  return new AxiosError(
    "Request failed with status code 400",
    "ERR_BAD_REQUEST",
    config,
    null,
    response
  );
}

describe("getErrorMessage", () => {
  it("백엔드가 보낸 message 문자열을 그대로 쓴다", () => {
    expect(getErrorMessage(axiosErrorWith({ message: "사용자를 찾을 수 없습니다." }))).toBe(
      "사용자를 찾을 수 없습니다."
    );
  });

  it("검증 에러처럼 message 가 배열이면 쉼표로 잇는다", () => {
    expect(getErrorMessage(axiosErrorWith({ message: ["name 은 필수", "email 형식"] }))).toBe(
      "name 은 필수, email 형식"
    );
  });

  it("응답이 없으면 axios 에러 문구를 쓴다", () => {
    expect(getErrorMessage(new AxiosError("Network Error"))).toBe("Network Error");
  });
});
