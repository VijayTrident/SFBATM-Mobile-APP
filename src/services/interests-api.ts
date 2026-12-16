import type { ThunkDispatch, UnknownAction } from "@reduxjs/toolkit";

import { api } from "@/services/api";
import { profilesApi } from "@/services/profiles-api";
import type { RootState } from "@/store";
import type { ProfileCard } from "@/types/dashboard";
import type {
  InterestMutationResponse,
  InterestsParams,
  InterestsResponse,
  MatchesResponse,
  RespondInterestRequest,
  SendInterestRequest,
  ShortlistResponse,
} from "@/types/interest";

type MessageResponse = { message: string };

function patchSearchCards(
  dispatch: ThunkDispatch<RootState, unknown, UnknownAction>,
  getState: () => RootState,
  userId: string,
  recipe: (card: ProfileCard) => void,
) {
  const patches = profilesApi.util
    .selectCachedArgsForQuery(getState(), "searchProfiles")
    .map((args) =>
      dispatch(
        profilesApi.util.updateQueryData("searchProfiles", args, (draft) => {
          const card = draft.profiles.find((p) => p.id === userId);
          if (card) recipe(card);
        }),
      ),
    );
  return () => patches.forEach((patch) => patch.undo());
}

export const interestsApi = api.injectEndpoints({
  endpoints: (build) => ({
    getReceivedInterests: build.query<InterestsResponse, InterestsParams>({
      query: (params) => ({
        url: "/interests/received",
        params: params?.status ? { status: params.status } : undefined,
      }),
      providesTags: ["Interests"],
    }),

    getSentInterests: build.query<InterestsResponse, InterestsParams>({
      query: (params) => ({
        url: "/interests/sent",
        params: params?.status ? { status: params.status } : undefined,
      }),
      providesTags: ["Interests"],
    }),

    getMatches: build.query<MatchesResponse, void>({
      query: () => "/interests/matches",
      providesTags: ["Interests"],
    }),

    sendInterest: build.mutation<InterestMutationResponse, SendInterestRequest>(
      {
        query: ({ userId, message }) => ({
          url: `/interests/${userId}`,
          method: "POST",
          body: message?.trim() ? { message: message.trim() } : {},
        }),
        async onQueryStarted(
          { userId },
          { dispatch, getState, queryFulfilled },
        ) {
          try {
            const { data } = await queryFulfilled;
            patchSearchCards(
              dispatch,
              getState as () => RootState,
              userId,
              (card) => {
                card.interest = {
                  id: data.interest.id,
                  status: data.interest.status,
                  direction: "SENT",
                };
              },
            );
          } catch {
            // Error is surfaced to the caller through the mutation result.
          }
        },
        invalidatesTags: ["Interests", "Me"],
      },
    ),

    respondToInterest: build.mutation<
      InterestMutationResponse,
      RespondInterestRequest
    >({
      query: ({ id, status }) => ({
        url: `/interests/${id}`,
        method: "PATCH",
        body: { status },
      }),
      async onQueryStarted(
        { id, status },
        { dispatch, getState, queryFulfilled },
      ) {
        const state = getState() as RootState;
        const patches = interestsApi.util
          .selectCachedArgsForQuery(state, "getReceivedInterests")
          .map((args) =>
            dispatch(
              interestsApi.util.updateQueryData(
                "getReceivedInterests",
                args,
                (draft) => {
                  const item = draft.interests.find((i) => i.id === id);
                  if (item) item.status = status;
                },
              ),
            ),
          );
        try {
          await queryFulfilled;
        } catch {
          patches.forEach((patch) => patch.undo());
        }
      },
      invalidatesTags: [
        "Interests",
        "Me",
        "Notifications",
        "NotificationCount",
      ],
    }),

    getShortlist: build.query<ProfileCard[], void>({
      query: () => "/shortlists",
      transformResponse: (response: ShortlistResponse) => response.shortlist,
      providesTags: ["Shortlist"],
    }),

    addToShortlist: build.mutation<MessageResponse, string>({
      query: (userId) => ({ url: `/shortlists/${userId}`, method: "POST" }),
      async onQueryStarted(userId, { dispatch, getState, queryFulfilled }) {
        const undo = patchSearchCards(
          dispatch,
          getState as () => RootState,
          userId,
          (card) => {
            card.shortlisted = true;
          },
        );
        try {
          await queryFulfilled;
        } catch {
          undo();
        }
      },
      invalidatesTags: ["Shortlist"],
    }),

    removeFromShortlist: build.mutation<MessageResponse, string>({
      query: (userId) => ({ url: `/shortlists/${userId}`, method: "DELETE" }),
      async onQueryStarted(userId, { dispatch, getState, queryFulfilled }) {
        const undo = patchSearchCards(
          dispatch,
          getState as () => RootState,
          userId,
          (card) => {
            card.shortlisted = false;
          },
        );
        const undoList = dispatch(
          interestsApi.util.updateQueryData(
            "getShortlist",
            undefined,
            (draft) => draft.filter((p) => p.id !== userId),
          ),
        );
        try {
          await queryFulfilled;
        } catch {
          undo();
          undoList.undo();
        }
      },
      invalidatesTags: ["Shortlist"],
    }),
  }),
});

export const {
  useGetReceivedInterestsQuery,
  useGetSentInterestsQuery,
  useGetMatchesQuery,
  useSendInterestMutation,
  useRespondToInterestMutation,
  useGetShortlistQuery,
  useAddToShortlistMutation,
  useRemoveFromShortlistMutation,
} = interestsApi;
