import { http } from "@/utils/http";

export type UserResult = {
  success: boolean;
  data: {
    /** 头像 */
    avatar: string;
    /** 用户名 */
    username: string;
    /** 昵称 */
    nickname: string;
    /** 当前登录用户的角色 */
    roles: Array<string>;
    /** 按钮级别权限 */
    permissions: Array<string>;
    /** `token` */
    accessToken: string;
    /** 用于调用刷新`accessToken`的接口时所需的`token` */
    refreshToken: string;
    /** `accessToken`的过期时间（格式'xxxx/xx/xx xx:xx:xx'） */
    expires: Date;
  };
};

export type RefreshTokenResult = {
  success: boolean;
  data: {
    /** `token` */
    accessToken: string;
    /** 用于调用刷新`accessToken`的接口时所需的`token` */
    refreshToken: string;
    /** `accessToken`的过期时间（格式'xxxx/xx/xx xx:xx:xx'） */
    expires: Date;
  };
};

/** 刷新`token` */
// export const refreshTokenApi = (data?: object) => {
//   return http.request<RefreshTokenResult>("post", "/refresh-token", { data });
// };

/** 登录 POST /api/auth/login */
export async function authLogin(data) {
  return http.request<any>("post", "/api/auth/login", {
    data
  });
}

// 获取账户资料
export async function queryUserInfo(options?: any) {
  return http.request<any>("get", "/api/account/profile", {
    data: options
  });
}

// 获取用户菜单
export async function queryUserMenu() {
  return http.request<any>("get", "/api/account/menus");
}

// 获取用户权限
export async function queryPermissions() {
  return http.request<any>("get", "/api/account/permissions");
}
