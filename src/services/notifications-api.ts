import type { ThunkDispatch, UnknownAction } from "@reduxjs/toolkit";

import { api } from "@/services/api";
import type { RootState } from "@/store";
import type {
  NotificationsParams,
  NotificationsResponse,
} from "@/types/notification";

type UnreadCountResponse = { unread: number };
type MessageResponse = { message: string };

function patchNotificationLists(
  dispatch: ThunkDispatch<RootState, unknown, UnknownAction>,
  getState: () => RootState,
  recipe: (draft: NotificationsResponse) => void,
) {
  const patches = notificationsApi.util
    .selectCachedArgsForQuery(getState(), "getNotifications")
    .map((args) =>
      dispatch(
        notificationsApi.util.updateQueryData("getNotifications", args, recipe),
      ),
    );
  return () => patches.forEach((patch) => patch.undo());
}

export const notificationsApi = api.injectEndpoints({
  endpoints: (build) => ({
    getNotifications: build.query<NotificationsResponse, NotificationsParams>({
      query: ({ page = 1, pageSize = 20, unreadOnly }) => ({
        url: "/notifications",
        params: { page, pageSize, ...(unreadOnly ? { unread: "true" } : {}) },
      }),
      serializeQueryArgs: ({ endpointName, queryArgs }) =>
        `${endpointName}(${queryArgs.unreadOnly ? "unread" : "all"})`,
      merge: (cache, incoming, { arg }) => {
        if (!arg.page || arg.page === 1) return incoming;
        const seen = new Set(cache.notifications.map((n) => n.id));
        return {
          notifications: [
            ...cache.notifications,
            ...incoming.notifications.filter((n) => !seen.has(n.id)),
          ],
          unread: incoming.unread,
          pagination: incoming.pagination,
        };
      },
      forceRefetch: ({ currentArg, previousArg }) =>
        currentArg?.page !== previousArg?.page,
      providesTags: ["Notifications"],
    }),

    getUnreadNotificationCount: build.query<number, void>({
      query: () => "/notifications/unread-count",
      transformResponse: (response: UnreadCountResponse) => response.unread,
      providesTags: ["NotificationCount"],
    }),

    markNotificationRead: build.mutation<MessageResponse, string>({
      query: (id) => ({ url: `/notifications/${id}/read`, method: "PATCH" }),
      async onQueryStarted(id, { dispatch, getState, queryFulfilled }) {
        const undo = patchNotificationLists(
          dispatch,
          getState as () => RootState,
          (draft) => {
            const n = draft.notifications.find((x) => x.id === id);
            if (n && !n.isRead) {
              n.isRead = true;
              draft.unread = Math.max(0, draft.unread - 1);
            }
          },
        );
        const undoCount = dispatch(
          notificationsApi.util.updateQueryData(
            "getUnreadNotificationCount",
            undefined,
            (draft) => Math.max(0, draft - 1),
          ),
        );
        try {
          await queryFulfilled;
        } catch {
          undo();
          undoCount.undo();
        }
      },
      invalidatesTags: ["NotificationCount", "Me"],
    }),

    markAllNotificationsRead: build.mutation<MessageResponse, void>({
      query: () => ({ url: "/notifications/read-all", method: "PATCH" }),
      async onQueryStarted(_, { dispatch, getState, queryFulfilled }) {
        const undo = patchNotificationLists(
          dispatch,
          getState as () => RootState,
          (draft) => {
            draft.notifications.forEach((n) => {
              n.isRead = true;
            });
            draft.unread = 0;
          },
        );
        const undoCount = dispatch(
          notificationsApi.util.updateQueryData(
            "getUnreadNotificationCount",
            undefined,
            () => 0,
          ),
        );
        try {
          await queryFulfilled;
        } catch {
          undo();
          undoCount.undo();
        }
      },
      invalidatesTags: ["NotificationCount", "Me"],
    }),

    deleteNotification: build.mutation<MessageResponse, string>({
      query: (id) => ({ url: `/notifications/${id}`, method: "DELETE" }),
      async onQueryStarted(id, { dispatch, getState, queryFulfilled }) {
        const undo = patchNotificationLists(
          dispatch,
          getState as () => RootState,
          (draft) => {
            const index = draft.notifications.findIndex((x) => x.id === id);
            if (index === -1) return;
            if (!draft.notifications[index].isRead) {
              draft.unread = Math.max(0, draft.unread - 1);
            }
            draft.notifications.splice(index, 1);
            draft.pagination.total = Math.max(0, draft.pagination.total - 1);
          },
        );
        try {
          await queryFulfilled;
        } catch {
          undo();
        }
      },
      invalidatesTags: ["NotificationCount", "Me"],
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useGetUnreadNotificationCountQuery,
  useMarkNotificationReadMutation,
  useMarkAllNotificationsReadMutation,
  useDeleteNotificationMutation,
} = notificationsApi;
