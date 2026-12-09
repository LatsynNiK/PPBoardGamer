# Доменная модель PPBoardGamer

Модель описана в формате [PlantUML](https://plantuml.com/).

## Файлы

| Файл | Описание |
|------|----------|
| [PPBoardGamer-domain.puml](./PPBoardGamer-domain.puml) | Классы, перечисления, связи |
| [PPBoardGamer-er.puml](./PPBoardGamer-er.puml) | ER-диаграмма (таблицы, PK/FK, ограничения) |
| [PPBoardGamer-use-cases.puml](./PPBoardGamer-use-cases.puml) | Прецеденты портала |

## Просмотр диаграмм

**VS Code / Cursor:** расширение [PlantUML](https://marketplace.visualstudio.com/items?itemName=jebbs.plantuml) → `Alt+D` для предпросмотра.

**CLI:**

```bash
java -jar plantuml.jar PPBoardGamer-domain.puml
```

**Онлайн:** скопировать содержимое `.puml` на [plantuml.com/plantuml](https://www.plantuml.com/plantuml/uml/).

## Контексты

- **Каталог** — `Game`, `Publisher`, `GameCategory`
- **Пользователи** — `User`
- **Коллекция** — `CollectionEntry` (owned / wishlist)
- **Отзывы** — `Review`
- **Журнал партий** — `PlaySession`, `PlaySessionParticipant`
- **Сообщество** — `Event`, `EventRegistration`, `Friendship` (фаза 4)

## Legacy

Файл `PPBoardGamer.vpp` (Visual Paradigm) сохранён как архив; в нём только пустая Use Case-диаграмма `PPBoardGamerPortal`. Источник истины — PlantUML.
