import { defineStore } from "pinia";
import type { RouteRecordRaw } from "vue-router";
import {
  type userType,
  store,
  router,
  resetRouter,
  routerArrays
} from "../utils";
import {
  authLogin,
  queryUserInfo,
  queryPermissions,
  queryUserMenu
} from "@/api/user";
import { useMultiTagsStoreHook } from "./multiTags";
import { setUserInfo, setToken, removeToken } from "@/utils/auth";
import { LocalKey } from "@/constants/localKey";
import { Storage } from "@/utils/storage";
// import { addAsyncRoutes } from "@/router/utils";
// import { initRouter, getTopMenu } from "@/router/utils";
import { generateDynamicRoutes } from "@/router/helper/routeHelper";
function sortMenus(menus: RouteRecordRaw[] = []) {
  return menus
    .filter(n => {
      const flag = !n.meta?.hideInMenu;
      if (flag && n.children?.length) {
        n.children = sortMenus(n.children);
      }
      return flag;
    })
    .sort((a, b) => ~~Number(a.meta?.orderNo) - ~~Number(b.meta?.orderNo));
}

export const useUserStore = defineStore("pure-user", {
  state: (): userType => ({
    // 头像
    avatar: "",
    // 用户名
    username: "",
    // 昵称
    nickname: "",
    // 页面级别权限
    roles: [],
    // 按钮级别权限
    permissions: [],
    menus: [],
    // 是否勾选了登录页的免登录
    isRemembered: false,
    // 登录页的免登录存储几天，默认7天
    loginDay: 7,
    token: ""
  }),
  actions: {
    async init() {
      const token = Storage.get(LocalKey.token);
      if (token) {
        this.token = token;
        const userInfo = Storage.get(LocalKey.userInfo);
        this.SET_USERINFO(userInfo);
        await this.fetchPermsAndMenus();
        // router.push(getTopMenu(true).path);
        // initRouter().then(() => {
        //   console.log(getTopMenu(true));
        //   router.push(getTopMenu(true).path);
        // });
      }
    },

    SET_USERINFO(userInfo: any) {
      this.avatar = userInfo.avatar;
      this.username = userInfo.username;
      this.nickname = userInfo.nickname;
      this.roles = userInfo.roles;
    },
    /** 存储是否勾选了登录页的免登录 */
    SET_ISREMEMBERED(bool: boolean) {
      this.isRemembered = bool;
    },
    /** 设置登录页的免登录存储几天 */
    SET_LOGINDAY(value: number) {
      this.loginDay = Number(value);
    },

    /** 登入 */
    async loginByUsername(data) {
      return new Promise<boolean>((resolve, reject) => {
        authLogin(data)
          .then(async ({ token }) => {
            if (token) {
              this.token = token;
              setToken(token);
              await this.afterLogin();
            }
            resolve(true);
          })
          .catch(() => {
            reject(false);
          });
      });
    },

    /** 登录成功之后, 获取用户信息以及生成权限路由 */
    async afterLogin() {
      try {
        // const wsStore = useWsStore();
        const userInfoData = await queryUserInfo();
        this.SET_USERINFO(userInfoData);
        setUserInfo(userInfoData);
        await this.fetchPermsAndMenus();
        // sseStore.initServerMsgListener();
        return Promise.resolve(true);
      } catch {
        return Promise.reject(false);
        // return logout();
      }
    },

    /** 前端登出（不调用接口） */
    clearLoginStatus() {
      this.username = "";
      this.roles = [];
      this.permissions = [];
      removeToken();
      useMultiTagsStoreHook().handleTags("equal", [...routerArrays]);
      resetRouter();
      router.push("/login");
    },

    // 获取权限及菜单
    async fetchPermsAndMenus() {
      // const wsStore = useWsStore();
      const [menusData, permsData] = await Promise.all([
        queryUserMenu(),
        queryPermissions()
      ]);
      console.log(menusData, permsData);
      this.permissions = permsData;
      const result = generateDynamicRoutes(
        menusData as unknown as RouteRecordRaw[]
      );
      console.log(result, "----0");
      this.menus = sortMenus(result);
    }

    /** 刷新`token` */
    // async handRefreshToken(data) {
    //   return new Promise<RefreshTokenResult>((resolve, reject) => {
    //     refreshTokenApi(data)
    //       .then(data => {
    //         if (data) {
    //           setToken(data.data);
    //           resolve(data);
    //         }
    //       })
    //       .catch(error => {
    //         reject(error);
    //       });
    //   });
    // }
  }
});

export function useUserStoreHook() {
  return useUserStore(store);
}
