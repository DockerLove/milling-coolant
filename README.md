# Разработка алгоритма автоматического выбора СОЖ для фрезерования

# Запуск через Docker
```bash
docker build -t milling-coolant .
docker run --rm -p 3000:3000 milling-coolant
```
Открыть в браузере: http://localhost:3000

## Запуск через docker-compose
```bash
docker compose up --build -d
```

## Запуск без Docker
```bash
yarn install
yarn start
```

