# PPBoardGamer — Frontend

Angular SPA для портала настольных игр.

## Запуск

```bash
npm install
npm start
```

Приложение откроется на [http://localhost:8030](http://localhost:8030).

## Сборка

```bash
npm run build
```

## Структура

```
src/app/
├── components/     # Переиспользуемые компоненты (карточка игры, поиск, рейтинг)
├── data/           # Mock-данные
├── layout/         # Header, Footer, Layout
├── models/         # TypeScript-модели
└── pages/          # Страницы: главная, каталог, карточка игры, коллекция
```

## PrimeNG

Используются компоненты: `Button`, `InputText`, `IconField`, `Rating`, `SelectButton`, `Tag`, `Message`, `Divider`.

Тема: **lara-dark-amber** с кастомными CSS-переменными для фирменного тёмного стиля.
