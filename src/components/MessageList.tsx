import {useDialogs, useMessages} from "../api/queries";
import {fullName} from "../lib/format";
import {MessageBubble} from "./MessageBubble";
import {Pagination} from "./Pagination";
import {LoadError, Loading} from "./StatusText";

type Props = {chatId: string | null; page: number; onPageChange: (page: number) => void};

// Right column: a page of messages of one dialog or of all dialogs (chatId = null)
export function MessageList({chatId, page, onPageChange}: Props) {
    const {data, isPending, isError, isPlaceholderData} = useMessages(chatId, page);
    const dialogTitle = useDialogTitle();

    return (
        <main className="messages">
            <h1 className="messages-title">{chatId === null ? "Все диалоги" : dialogTitle(chatId)}</h1>

            <div className="messages-body" aria-busy={isPending || isPlaceholderData}>
                {(isPending || isPlaceholderData) && <Loading/>}
                {isError && <LoadError/>}
                {data && data.messages.length === 0 && <p className="status">Сообщений пока нет</p>}
                {/* The backend sends newest first, a messenger shows oldest first */}
                {data && data.messages.length > 0 && (
                    <ol className={isPlaceholderData ? "bubbles bubbles-stale" : "bubbles"}>
                        {data.messages.toReversed().map((message) => (
                            <MessageBubble
                                key={message.id}
                                message={message}
                                dialogTitle={chatId === null ? dialogTitle(message.chatId) : undefined}
                            />
                        ))}
                    </ol>
                )}
            </div>

            {data && data.totalPages > 0 && (
                <Pagination page={page} totalPages={data.totalPages} onPageChange={onPageChange}/>
            )}
        </main>
    );
}

// Name of a dialog by its id: taken from the list on the left, the id itself until the list is loaded
function useDialogTitle(): (chatId: string) => string {
    const {data: dialogs} = useDialogs();

    return (chatId) => {
        const dialog = dialogs?.find((item) => item.chatId === chatId);
        if (!dialog) return `Диалог ${chatId}`;
        return dialog.username ? `${fullName(dialog)} @${dialog.username}` : fullName(dialog);
    };
}
