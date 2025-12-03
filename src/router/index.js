import { createRouter, createWebHashHistory } from "vue-router";
// 引入模块路由

const routes = [
  {
    path: "/",
    component: () => import("@/components/singleComponent/AsideSkeleton.vue"),
    redirect: { name: "monitoringDataManage" },
    children: [
      {
        path: "speciesIdentifyManage",
        name: "speciesIdentifyManage",
        meta: { activeMenuIndex: "speciesIdentifyManage"},
        component: () => import("@/views/business/speciesIdentifyManage/speciesIdentifyManage.vue"),
      },
      {
        path: "monitoringDataManage",
        name: "monitoringDataManage",
        meta: { activeMenuIndex: "monitoringDataManage"},
        component: () => import("@/views/business/monitoringDataManage/monitoringDataManage.vue"),
      },
      {
        path: "habitatAssessment",
        name: "habitatAssessment",
        meta: { activeMenuIndex: "habitatAssessment"},
        component: () => import("@/views/business/habitatAssessment/habitatAssessment.vue"),
      },
      {
        path: "warningAnalysis",
        name: "warningAnalysis",
        meta: { activeMenuIndex: "warningAnalysis"},
        component: () => import("@/views/business/warningAnalysis/warningAnalysis.vue"),
      },
      {
        path: "decisionSupport",
        name: "decisionSupport",
        meta: { activeMenuIndex: "decisionSupport"},
        component: () => import("@/views/business/decisionSupport/decisionSupport.vue"),
      },
      {
        path: "systemManage",
        name: "systemManage",
        meta: { activeMenuIndex: "systemManage"},
        component: () => import("@/views/business/systemManage/systemManage.vue"),
      },

    ],
  },

];
export const router = createRouter({
    history: createWebHashHistory(),
    routes: routes
});
