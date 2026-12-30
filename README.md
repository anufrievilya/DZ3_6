# Приложение «Товары» на React и NestJS

Приложение со списком товаров. React загружает товары с сервера NestJS, 
добавляет новые товары через форму и показывает список. 
Данные хранятся в памяти сервера, базы данных нет.

**Тема и коллекция:** список товаров «Товары». Одна запись — это объект `{ id, title }`: номер товара и его название.

Выполнена базовая часть и все четыре дополнения:

1. Пустые значения.
2. Недоступность и восстановление сервера.
3. Дополнительная функция с AI, поиск по списку, сортировка и счётчик.
4. Ручной вклад, защита от повторной отправки и очистка поля после добавления.

## Окружение

Проверено на:

- Node.js `v26.13.0`
- npm `12.2.1`
- Windows 11

Используются NestJS 12, React 19, Vite 7, TypeScript 6 (сервер) и TypeScript 5.9 (клиент). 
База данных, авторизация, деплой и внешние API не нужны.

## Адреса

| Что | Адрес |
|---|---|
| Клиент React (Vite) | `http://localhost:5173/` |
| API NestJS напрямую | `http://localhost:3000/products` |
| API через proxy Vite | `http://localhost:5173/api/products` |

### GET `/products` (через клиент   GET `/api/products`)

Возвращает массив всех товаров, которые сейчас лежат в памяти сервера

```json
[
  { "id": 1, "title": "Хлеб" },
  { "id": 2, "title": "Молоко" }
]
```

Пока товаров нет, возвращается пустой массив `[]`.

### POST `/products` (через клиент: POST `/api/products`)

Запрос:

```json
{ "title": "Хлеб" }
```

Успешный ответ — статус `201 Created` и созданная запись:

```json
{ "id": 1, "title": "Хлеб" }
```

Если название пустое или состоит из одних пробелов, сервер отвечает `400 Bad Request` и ничего не добавляет

```json
{
  "message": "Название товара не должно быть пустым (получено: «   »)",
  "error": "Bad Request",
  "statusCode": 400
}
```

## Установка и запуск

Нужно открыть два терминала: один для сервера, второй для клиента.

### Сервер NestJS

```bash
cd server
npm install
npm run start:dev
```

Или без режима наблюдения:

```bash
cd server
npm install
npm run build
npm run start:prod
```

После запуска сервер слушает `http://localhost:3000`, а в терминале видно сообщение «Сервер запущен: http://localhost:3000».

### Клиент React

```bash
cd client
npm install
npm run dev
```

После запуска откройте в браузере `http://localhost:5173/`.

Сборка клиента и сервера:

```bash
cd client
npm run build

cd ../server
npm run build
```

## Структура проекта

```text
homework-6/
  README.md
  server/
    package.json
    package-lock.json
    nest-cli.json
    tsconfig.json
    tsconfig.build.json
    src/
      main.ts
      app.module.ts
      products/
        product.interface.ts
        products.module.ts
        products.controller.ts
        products.service.ts
  client/
    package.json
    package-lock.json
    index.html
    vite.config.ts
    tsconfig.json
    tsconfig.app.json
    tsconfig.node.json
    src/
      main.tsx
      App.tsx
      types.ts
      index.css
      components/
        ProductForm.tsx
        ProductList.tsx
```
