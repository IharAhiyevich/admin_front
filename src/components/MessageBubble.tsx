import {useState} from "react";
import type {Message} from "../api/admin-api";
import {formatTime, fullName, photoUrl} from "../lib/format";

// The user is on the left, the bot is on the right. dialogTitle is given in «Все диалоги».
export function MessageBubble({message, dialogTitle}: {message: Message; dialogTitle?: string}) {
    const isBot = message.role === "assistant";

    return (
        <li className={isBot ? "bubble bubble-bot" : "bubble"}>
            {dialogTitle && <span className="bubble-dialog muted">Диалог: {dialogTitle}</span>}
            <span className="bubble-head">
                <strong>{isBot ? "Бот" : fullName(message)}</strong>
                <time className="muted" dateTime={message.sentAt}>{formatTime(message.sentAt)}</time>
            </span>
            <MessageBody text={message.text} isBot={isBot}/>
        </li>
    );
}

// A photo sent by the bot is shown as a picture; if it does not load — as the text from the log
function MessageBody({text, isBot}: {text: string; isBot: boolean}) {
    const [isBroken, setIsBroken] = useState(false);
    const photo = isBot ? photoUrl(text) : undefined;

    if (photo && !isBroken) {
        return <img className="bubble-photo" src={photo} alt="Фото от бота" onError={() => setIsBroken(true)}/>;
    }
    return <p className="bubble-text">{text}</p>;
}
