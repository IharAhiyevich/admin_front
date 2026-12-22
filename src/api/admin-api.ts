// The only module that talks to the backend. Contract: docs/api/admin-api.md in the backend repository.

export type Role = "user" | "assistant";

type Author = {firstName: string | null; lastName: string | null; username: string | null};

export type Dialog = Author & {
    chatId: string;
    lastMessage: {role: Role; text: string; sentAt: string};
};

export type Message = Author & {id: string; chatId: string; role: Role; text: string; sentAt: string};

export type MessagesPage = {
    messages: Message[]; // newest first
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
};

export class ApiError extends Error {
    constructor(readonly status: number, readonly code: string, message: string) {
        super(message);
        this.name = "ApiError";
    }
}

const TIMEOUT_MS = 15_000;

export const adminApi = {
    async getDialogs(signal?: AbortSignal): Promise<Dialog[]> {
        const {dialogs} = await get<{dialogs: Dialog[]}>("get-dialogs", {}, signal);
        return dialogs;
    },

    // chatId = null — messages of all dialogs
    getMessages({chatId, page}: {chatId: string | null; page: number}, signal?: AbortSignal): Promise<MessagesPage> {
        const params: Record<string, string> = {page: String(page)};
        if (chatId !== null) params.chatId = chatId;
        return get<MessagesPage>("get-messages", params, signal);
    },
};

async function get<T>(path: string, params: Record<string, string>, signal?: AbortSignal): Promise<T> {
    const baseUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");
    if (!baseUrl) throw new Error("VITE_API_URL is not set (see .env.example)");

    const timeout = AbortSignal.timeout(TIMEOUT_MS);
    const response = await fetch(`${baseUrl}/${path}?${new URLSearchParams(params)}`, {
        signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    });

    if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new ApiError(response.status, body?.error?.code ?? "unknown", body?.error?.message ?? response.statusText);
    }
    return await response.json() as T;
}
