import outsideLayout from "./outsideLayout";
import basic from "./basic";
import type { RouteRecordRaw } from "vue-router";

export const rootRoute: RouteRecordRaw = {
  path: "/",
  name: "Layout",
  redirect: "/dashboard",
  component: () => import("@/layout/index.vue"),
  meta: {
    title: "Layout"
  },
  children: []
};

export const basicRoutes: Array<RouteRecordRaw> = [
  // Layout之外的路由
  ...outsideLayout,
  // 基础路由
  ...basic
];
