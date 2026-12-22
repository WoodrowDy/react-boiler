/**
 * 백엔드(nest-boiler) 응답 모양. 백엔드 쪽 원본은 src/global/dtos/ 의
 * object-response.dto.ts, list-response.dto.ts, response-meta.ts, filters/http-exception.filter.ts.
 * 백엔드 응답이 바뀌면 여기도 같이 고친다.
 */

export type ResponseMeta = {
  traceId?: string;
  timestamp: string;
};

/** 단건 응답 (GET /users/:id, POST 등) */
export type ObjectResponse<T> = {
  row: T;
  responseCode?: string;
  extras?: unknown;
  meta: ResponseMeta;
};

/** 목록 응답 (GET /users 등). count 는 페이지와 상관없는 전체 개수 */
export type ListResponse<T> = {
  rows: T[];
  count: number;
  meta: ResponseMeta;
};

/** 에러 응답. message 는 문자열이거나, 검증 에러면 문자열 배열이다 */
export type ErrorResponse = {
  message: string | string[];
  error: string;
  statusCode: number;
  meta: ResponseMeta;
};

/** 목록 공통 페이지 조건 (nest-boiler PaginationQuery: page 기본 1, pageSize 기본 10, 최대 100) */
export type PaginationQuery = {
  page?: number;
  pageSize?: number;
};
