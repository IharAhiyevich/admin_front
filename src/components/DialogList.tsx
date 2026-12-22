import type {Dialog} from "../api/admin-api";
import {useDialogs} from "../api/queries";
import {formatTime, fullName} from "../lib/format";
import {LoadError, Loading} from "./StatusText";

type Props = {selectedChatId: string | null; onSelect: (chatId: string | null) => void};

// Left column: «Все диалоги» and one item per dialog, the freshest first (the backend sorts them)
export function DialogList({selectedChatId, onSelect}: Props) {
    const {data: dialogs, isPending, isError} = useDialogs();

    return (
        <nav className="dialogs" aria-label="Диалоги">
            <button
                type="button"
                className="dialog dialog-all"
                aria-current={selectedChatId === null}
                onClick={() => onSelect(null)}
            >
                Все диалоги
            </button>
            {isPending && <Loading/>}
            {isError && <LoadError/>}
            {dialogs?.map((dialog) => (
                <DialogItem
                    key={dialog.chatId}
                    dialog={dialog}
                    selected={dialog.chatId === selectedChatId}
                    onSelect={() => onSelect(dialog.chatId)}
                />
            ))}
        </nav>
    );
}

function DialogItem({dialog, selected, onSelect}: {dialog: Dialog; selected: boolean; onSelect: () => void}) {
    const {lastMessage, username} = dialog;

    return (
        <button type="button" className="dialog" aria-current={selected} onClick={onSelect}>
            <span className="dialog-head">
                <span className="dialog-name">
                    {fullName(dialog)}
                    {username && <span className="muted"> @{username}</span>}
                </span>
                <time className="muted" dateTime={lastMessage.sentAt}>{formatTime(lastMessage.sentAt)}</time>
            </span>
            <span className="dialog-preview muted">
                {lastMessage.role === "assistant" && "Бот: "}
                {lastMessage.text}
            </span>
        </button>
    );
}
