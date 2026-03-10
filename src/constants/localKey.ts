export const LocalKey = {
  token: "TOKEN",
  userInfo: "USER_INFO"
} as const;
export type TLocalKey = (typeof LocalKey)[keyof typeof LocalKey];
