import { $t } from "@/plugins/i18n";
import type { RouteRecordRaw } from "vue-router";

const moduleName = "Home";
const routes: Array<RouteRecordRaw> = [
  {
    path: "/dashboard",
    name: moduleName,
    redirect: "/dashboard/welcome",
    meta: {
      title: $t("routes.dashboard.dashboard"),
      icon: "ant-design:dashboard-outlined"
    },
    children: [
      {
        path: "welcome",
        name: `${moduleName}-welcome`,
        meta: {
          title: $t("routes.dashboard.workbench"),
          icon: "ant-design:home-filled"
        },
        component: () => import("@/views/dashboard/welcome/index.vue")
      }
    ]
  }
];

export default routes;
