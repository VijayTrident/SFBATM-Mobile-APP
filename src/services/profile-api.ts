import { api } from "@/services/api";
import type { MyContact } from "@/types/auth";

export const profileApi = api.injectEndpoints({
  endpoints: (build) => ({
    getMyContact: build.query<MyContact, void>({
      query: () => "/profile/me/contact",
      providesTags: ["Me"],
    }),
  }),
});

export const { useGetMyContactQuery } = profileApi;
