# Админка бота

Показывает переписку Telegram-бота: список диалогов и сообщения страницами по 5. Бэкенд и описание API — в репозитории
[Ahiyevich-homework-3](https://github.com/IharAhiyevich/Ahiyevich-homework-3/tree/week4)
([контракт](https://github.com/IharAhiyevich/Ahiyevich-homework-3/blob/week4/docs/api/admin-api.md)).
Устройство проекта и правила — [AGENTS.md](AGENTS.md), диаграмма компонентов — [docs/c4-3-component-admin.puml](docs/c4-3-component-admin.puml).

Входа пока нет (учебный проект): переписку видит любой, кто знает адрес админки.

## Локальный запуск

1. В репозитории бэкенда: `deno task dev:stack:start`, затем `deno task dev:functions` (или `deno task dev:start` вместе с ботом).
2. Здесь: скопировать `.env.example` в `.env.local` и вписать `VITE_API_URL=http://127.0.0.1:54321/functions/v1`.
3. `npm ci`, `npm run dev`, открыть http://localhost:5173.

## Размещение на Render

New → Static Site → этот репозиторий:

| Настройка | Значение |
|---|---|
| Branch | `week4` |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |
| Environment | `VITE_API_URL=https://<project-id>.supabase.co/functions/v1` |

## Ручная проверка

| Действие | Ожидаемый результат |
|---|---|
| Открыть админку | Выделено «Все диалоги», диалоги — свежие сверху, справа 5 последних сообщений, видно, из какого они диалога |
| Выбрать диалог | Только его сообщения, первая страница |
| Диалог из 12 сообщений, «← Старее» | 3 страницы: 5, 5 и 2 сообщения |
| Написать боту и обновить страницу | Сообщение и ответ на первой странице, диалог вверху списка |
| Журнал пуст | «Сообщений пока нет» |
| Бэкенд остановлен | «Не удалось загрузить данные, попробуйте позже», экран не пустой |
