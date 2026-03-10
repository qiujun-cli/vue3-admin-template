import { useUserStoreHook } from "@/store/modules/user";
import { Storage } from "@/utils/storage";
import { isString, isIncludeAllChildren } from "@pureadmin/utils";
import { LocalKey } from "@/constants/localKey";

/** 获取`token` */
export function getToken(): string | null {
  return Storage.get(LocalKey.token);
}
export function setToken(token: string) {
  Storage.set(LocalKey.token, token);
}

// 设置用户信息
export function setUserInfo(UserInfo: any) {
  Storage.set(LocalKey.userInfo, UserInfo);
}

// 获取用户信息
export function getUserInfo(): any {
  const info = Storage.get(LocalKey.userInfo);
  return info ? info : null;
}

/** 删除`token`以及key值为`user-info`的localStorage信息 */
export function removeToken() {
  Storage.remove(LocalKey.userInfo);
  Storage.remove(LocalKey.token);
}

/** 格式化token（jwt格式） */
export const formatToken = (token: string): string => {
  return "Bearer " + token;
};

/** 是否有按钮级别的权限（根据登录接口返回的`permissions`字段进行判断）*/
export const hasPerms = (value: string | Array<string>): boolean => {
  if (!value) return false;
  const allPerms = "*:*:*";
  const { permissions } = useUserStoreHook();
  if (!permissions) return false;
  if (permissions.length === 1 && permissions[0] === allPerms) return true;
  const isAuths = isString(value)
    ? permissions.includes(value)
    : isIncludeAllChildren(value, permissions);
  return isAuths ? true : false;
};
