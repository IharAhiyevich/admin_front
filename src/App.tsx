import {useState} from "react";
import {DialogList} from "./components/DialogList";
import {MessageList} from "./components/MessageList";

// chatId = null — «Все диалоги»
type View = {chatId: string | null; page: number};

export function App() {
    const [view, setView] = useState<View>({chatId: null, page: 1});

    return (
        <div className="app">
            {/* Choosing a dialog always opens its first page */}
            <DialogList selectedChatId={view.chatId} onSelect={(chatId) => setView({chatId, page: 1})}/>
            <MessageList
                chatId={view.chatId}
                page={view.page}
                onPageChange={(page) => setView((current) => ({...current, page}))}
            />
        </div>
    );
}
