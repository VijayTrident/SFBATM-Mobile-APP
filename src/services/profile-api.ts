import { api } from "@/services/api";
import type { MyContact } from "@/types/auth";
import type {
  OwnProfile,
  ProfileResponse,
  UpdateBasicDetailsRequest,
  UpdateLocationRequest,
  UpdateProfileResponse,
} from "@/types/profile";

export const profileApi = api.injectEndpoints({
  endpoints: (build) => ({
    getMyContact: build.query<MyContact, void>({
      query: () => "/profile/me/contact",
      providesTags: ["Me"],
    }),
    getMyProfile: build.query<OwnProfile, void>({
      query: () => "/profile/me",
      transformResponse: (response: ProfileResponse) => response.profile,
      providesTags: ["Me"],
    }),
    updateBasicDetails: build.mutation<
      UpdateProfileResponse,
      UpdateBasicDetailsRequest
    >({
      query: (body) => ({ url: "/profile/me", method: "PUT", body }),
      invalidatesTags: ["Me"],
    }),
    updateLocation: build.mutation<UpdateProfileResponse, UpdateLocationRequest>(
      {
        query: (body) => ({ url: "/profile/me", method: "PUT", body }),
        invalidatesTags: ["Me"],
      },
    ),
  }),
});

export const {
  useGetMyContactQuery,
  useGetMyProfileQuery,
  useUpdateBasicDetailsMutation,
  useUpdateLocationMutation,
} = profileApi;
