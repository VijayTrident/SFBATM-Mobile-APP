import { api } from "@/services/api";
import type { DashboardStats } from "@/types/dashboard";

export const dashboardApi = api.injectEndpoints({
  endpoints: (build) => ({
    getDashboardStats: build.query<DashboardStats, void>({
      query: () => "/dashboard/stats",
      providesTags: ["Me"],
    }),
  }),
});

export const { useGetDashboardStatsQuery } = dashboardApi;
