/**
 * nest-boiler users 응답 필드 (src/domain/template/users/dtos/response/user.dto.ts).
 * 날짜는 JSON 으로 오면 ISO 문자열이다.
 */

/** 목록 한 줄 (UserListItemResponse) */
export type UserListItem = {
  id: number;
  createdAt: string;
  updatedAt: string;
  email: string;
  name: string;
  boardCount: number;
};

/** 상세 (UserDetailResponse). 휴대폰 번호는 상세에만 온다 */
export type UserDetail = UserListItem & {
  phone: string;
};
