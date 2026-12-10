# Выбор СОЖ для фрезерования

Веб-приложение «Расчет режимов резания при фрезеровании» (лабораторные работы №1–8)
с блоком автоматического выбора смазочно-охлаждающей жидкости (СОЖ).

## Стек
React, TypeScript, Material UI (с Emotion), yarn. Упаковка — Docker.

## Запуск через Docker
```bash
docker build -t milling-coolant .
docker run --rm -p 3000:3000 milling-coolant
```
Открыть в браузере: http://localhost:3000

## Запуск через docker-compose
```bash
docker compose up --build
```
Остановить: `docker compose down`.

## Запуск без Docker
```bash
yarn install
yarn start
```

## Структура
- `src/Components` — компоненты интерфейса (Header, Content, Card, BlankParams, MachineParams, ToolParams, ToolImage, ProcessingParams, CoolantResult)
- `src/Dictionaries` — справочники (материалы, станки, инструмент, режимы, СОЖ)
- `src/Types` — типы данных
- `src/Context` — общее состояние введённых параметров
- `src/Utils/calculationFile.ts` — сохранение и открытие расчёта в JSON-файл
- `src/Algorithm/coolantSelector.ts` — алгоритм выбора СОЖ
- `src/icons` — собственные иконки проекта

БД не используется: все справочники хранятся в TypeScript-модулях.
