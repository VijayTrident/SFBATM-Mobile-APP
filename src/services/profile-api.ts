import { api } from "@/services/api";
import type { MyContact } from "@/types/auth";
import type {
  OwnProfile,
  ProfileResponse,
  UpdateBasicDetailsRequest,
  UpdateFamilyRequest,
  UpdateLocationRequest,
  UpdateLookingForRequest,
  UpdatePreferencesRequest,
  UpdateProfessionalRequest,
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
    updateLocation: build.mutation<
      UpdateProfileResponse,
      UpdateLocationRequest
    >({
      query: (body) => ({ url: "/profile/me", method: "PUT", body }),
      invalidatesTags: ["Me"],
    }),
    updateFamily: build.mutation<UpdateProfileResponse, UpdateFamilyRequest>({
      query: (body) => ({ url: "/profile/me/family", method: "PUT", body }),
      invalidatesTags: ["Me"],
    }),
    updateProfessional: build.mutation<
      UpdateProfileResponse,
      UpdateProfessionalRequest
    >({
      query: (body) => ({
        url: "/profile/me",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Me"],
    }),
    updatePreferences: build.mutation<
      UpdateProfileResponse,
      UpdatePreferencesRequest
    >({
      query: (body) => ({
        url: "/profile/me/preferences",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Me"],
    }),
    updateLookingFor: build.mutation<
      UpdateProfileResponse,
      UpdateLookingForRequest
    >({
      query: (body) => ({ url: "/profile/me", method: "PUT", body }),
      invalidatesTags: ["Me"],
    }),
  }),
});

export const {
  useGetMyContactQuery,
  useGetMyProfileQuery,
  useUpdateBasicDetailsMutation,
  useUpdateFamilyMutation,
  useUpdateLocationMutation,
  useUpdateLookingForMutation,
  useUpdatePreferencesMutation,
  useUpdateProfessionalMutation,
} = profileApi;
