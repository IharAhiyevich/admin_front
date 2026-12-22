# Архитектура админки бота (admin_front)

Веб-приложение владельца Telegram-бота: слева список диалогов, справа сообщения страницами по 5.
Бэкенд — отдельный репозиторий [Ahiyevich-homework-3](https://github.com/IharAhiyevich/Ahiyevich-homework-3), ветка `week4`:

- требования — [спецификация 6](https://github.com/IharAhiyevich/Ahiyevich-homework-3/blob/week4/docs/specs/06-admin-chat-history.md);
- **контракт API** — [docs/api/admin-api.md](https://github.com/IharAhiyevich/Ahiyevich-homework-3/blob/week4/docs/api/admin-api.md).
  Меняется API — сначала меняется контракт, потом `src/api/admin-api.ts`.

## Стек
React, TypeScript, Vite, TanStack Query (загрузка и кэш данных сервера), обычный CSS. Node 24 (`.nvmrc`), npm.
Размещение — Render Static Site.

## Структура

| Файл | Что делает |
|---|---|
| `src/main.tsx` | Точка входа, `QueryClientProvider` |
| `src/App.tsx` | Состояние экрана: выбранный диалог и страница |
| `src/api/admin-api.ts` | **Единственное место, где есть `fetch`** и адрес API; типы ответов, таймаут 15 с, `ApiError` |
| `src/api/queries.ts` | Хуки `useDialogs`, `useMessages`; один повтор при сбое, 4xx не повторяется |
| `src/components/DialogList.tsx` | Левая колонка: «Все диалоги» и диалоги |
| `src/components/MessageList.tsx` | Правая колонка: заголовок, сообщения, состояния загрузки, пустоты и ошибки |
| `src/components/MessageBubble.tsx` | Одно сообщение; фото бота — картинкой |
| `src/components/Pagination.tsx` | «Страница N из M», «Старее» и «Новее» |
| `src/components/StatusText.tsx` | Тексты «Загрузка…» и ошибки |
| `src/lib/format.ts` | Имя, время, адрес фото из `[фото] <адрес>` |
| `docs/c4-3-component-admin.puml` | Диаграмма компонентов (C4, уровень 3) |

## Правила
- Компоненты не вызывают `fetch` и не знают адреса API: данные — только через хуки из `src/api/queries.ts`.
- Адрес API — только из `VITE_API_URL`. Ключей и секретов в проекте нет и быть не может: всё, что начинается
  с `VITE_`, попадает в код страницы и видно любому.
- Порядок диалогов и размер страницы решает бэкенд. Сообщения приходят от новых к старым, `MessageList` разворачивает
  страницу. «Старее» — это `page + 1`.
- `chatId` и `id` — строки, в число не превращать (потеря точности).
- Текст сообщений — чужие данные: выводить только как текст, без `dangerouslySetInnerHTML`.
- Время — в часовом поясе браузера.
- Тексты для пользователя — из спецификации 6, на русском; комментарии в коде — на английском.
- Решения сверх спецификации: ответ `/dog` показан картинкой (если она не загрузилась — текстом из журнала); если имени
  в журнале нет — «Без имени».
- Изменился состав компонентов или запросов — обновить эту таблицу и диаграмму в `docs/`. SVG и PNG не коммитить.

## Команды
- `npm ci` — установить зависимости; `npm run dev` — локальный сервер, http://localhost:5173.
- `npm run check` — проверка типов; `npm run build` — проверка типов и сборка в `dist`; `npm run preview` — посмотреть сборку.

## Переменные окружения
`VITE_API_URL` — адрес функций бэкенда без `/` в конце. Шаблон — `.env.example`, локальное значение —
в `.env.local` (в `.gitignore`), на Render — Environment. Подставляется при сборке: после смены значения нужна новая сборка.
