import {QueryClient, useQuery} from "@tanstack/react-query";
import {adminApi, ApiError} from "./admin-api";

// Cache of the server data. Components get data only through these hooks.
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            // One retry; a request the backend has rejected (4xx) is not repeated
            retry: (failures, error) => failures < 1 && !(error instanceof ApiError && error.status < 500),
        },
    },
});

export function useDialogs() {
    return useQuery({queryKey: ["dialogs"], queryFn: ({signal}) => adminApi.getDialogs(signal)});
}

export function useMessages(chatId: string | null, page: number) {
    return useQuery({
        queryKey: ["messages", chatId, page],
        queryFn: ({signal}) => adminApi.getMessages({chatId, page}, signal),
        // While another page of the same dialog is loading, the previous one stays on the screen
        placeholderData: (previous, previousQuery) => previousQuery?.queryKey[1] === chatId ? previous : undefined,
    });
}
