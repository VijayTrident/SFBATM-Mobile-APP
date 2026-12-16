import { api } from "@/services/api";
import type {
  FilterOptions,
  SearchProfilesParams,
  SearchProfilesResponse,
} from "@/types/search";

/** Drops empty values so they aren't sent as `?city=` and treated as filters. */
function cleanParams(params: SearchProfilesParams) {
  return Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) =>
        value !== undefined &&
        value !== null &&
        !(typeof value === "string" && value.trim() === "") &&
        !(typeof value === "number" && Number.isNaN(value)),
    ),
  );
}

export const profilesApi = api.injectEndpoints({
  endpoints: (build) => ({
    searchProfiles: build.query<SearchProfilesResponse, SearchProfilesParams>({
      query: (params) => ({
        url: "/profiles/search",
        params: cleanParams(params),
      }),
      serializeQueryArgs: ({ endpointName, queryArgs }) => {
        const { page: _page, ...filters } = queryArgs;
        return `${endpointName}(${JSON.stringify(cleanParams(filters))})`;
      },
      merge: (cache, incoming, { arg }) => {
        if (!arg.page || arg.page === 1) return incoming;
        const seen = new Set(cache.profiles.map((p) => p.id));
        return {
          profiles: [
            ...cache.profiles,
            ...incoming.profiles.filter((p) => !seen.has(p.id)),
          ],
          pagination: incoming.pagination,
        };
      },
      forceRefetch: ({ currentArg, previousArg }) =>
        currentArg?.page !== previousArg?.page,
      providesTags: ["Profiles"],
    }),
    getFilterOptions: build.query<FilterOptions, void>({
      query: () => "/profiles/filter-options",
      providesTags: ["Profiles"],
    }),
  }),
});

export const { useSearchProfilesQuery, useGetFilterOptionsQuery } =
  profilesApi;
