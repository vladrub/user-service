Onion Architecture (NestJS + Prisma)

Краткое описание
— Внутренний userService, разрабатывался для микросервисной архитектуры. Реализован по принципам Onion Architecture: слой домена, приложения (use cases), инфраструктуры (API, хранилище, логирование), общие утилиты. Документация API — Swagger.

Ссылки
- Swagger UI: http://localhost:3000/api/doc
- Базовый префикс API: /api
- Версионирование: заголовок `X-Api-Version` (Header-based)

Технологии
- NestJS 10, TypeScript 5
- Prisma ORM (PostgreSQL) — установлена, но на текущем этапе не задействована
- Swagger (`@nestjs/swagger`)
- Валидация: `class-validator`, `class-transformer`
- Аутентификация: `passport`, JWT (access/refresh)
- Логирование: `winston`, ротация логов; кастомные исключения и глобальные фильтры ошибок

Требования
- Node.js 18+
- Yarn 1.x
- Docker + Docker Compose (для локальной БД)

Быстрый старт
1) Поднять инфраструктуру (Postgres + pgAdmin):
```bash
docker compose up -d
```
2) Создать `.env` (пример ниже) и применить миграции:
```bash
yarn prisma migrate deploy
```
3) Запустить сервис:
```bash
yarn start
```
4) Открыть Swagger: http://localhost:3000/api/doc

Пример .env
```env
# Postgres
DATABASE_URL="postgresql://root:root@localhost:5432/postgres?schema=public"

# JWT
JWT_ACCESS_SECRET=replace_me
JWT_REFRESH_SECRET=replace_me

# Сервисные переменные (логирование/трассировка)
SERVICE_ID=user-service-local
```

Docker Compose
- PostgreSQL: порт 5432
- pgAdmin: http://localhost:8000 (логин/пароль берутся из переменных `PGADMIN_DEFAULT_EMAIL`, `PGADMIN_DEFAULT_PASSWORD` в `docker-compose.yml`, по умолчанию `hello@rubanovich.dev` / `root`)

Скрипты
- Сборка: `yarn build`
- Запуск (prod): `yarn start:prod`
- Запуск (dev, watch): `yarn start:dev`
- Линт: `yarn lint`
- Тесты: `yarn test` / `yarn test:watch` / `yarn test:cov`

Архитектура (обзор папок)
- `src/core`: доменные сущности, интерфейсы репозиториев, бизнес-исключения, use-cases
- `src/infrastructure`: адаптеры и внешние детали —
  - `api`: контроллеры/DTO/стратегии аутентификации
  - `database`: in-memory репозитории (по умолчанию) и зачатки интеграции с Prisma
  - `logger`: интеграция с winston
  - `swagger`: конфигурация Swagger
- `src/common`: фильтры исключений, guards, валидаторы, общие DTO/ответы
- `src/app.module.ts`, `src/main.ts`: конфигурация приложения, глобальные пайпы/фильтры/guards, CORS, Swagger

HTTP-заголовки (требуемые Guard'ом)
Глобальный `RequestHeaderGuard` валидирует заголовки каждого запроса. Минимально необходимо отправлять:
- `X-App-Version`: string
- `X-Source`: string
- `X-User-Platform`: one of `web | web-mobile | ios | android | huawei`
- `X-User-DeviceId`: UUID v4
- `X-Trace-Id`: UUID v4
- `X-Forwarded-For`: список IP (валидируется)
- `X-Api-Version`: number (опционально, для версионирования)
- `X-Auth-Token`: JWT (опционально, если требуется авторизация)
- `X-Locale`: `ru | en` (опционально)
- `Accept-Language`: string (опционально)

Назначение заголовков: помимо совместимости и трассировки, они используются для корректного логирования ошибок и формирования диагностического контекста.

Маршрутизация и версия API
- Глобальный префикс: `/api`
- Версионирование по заголовку: `X-Api-Version`

Аутентификация
- JWT Access: секрет `JWT_ACCESS_SECRET`
- JWT Refresh: секрет `JWT_REFRESH_SECRET`
- Токены ожидаются в `Authorization: Bearer <token>` (см. стратегии `accessToken.strategy.ts`, `refreshToken.strategy.ts`)

Хранилище данных
- Текущее состояние: используется in-memory реализация репозиториев.
  - Пользователи: `src/infrastructure/database/inMemory/repositories/user.repository.impl.ts`
  - Коды подтверждения: `src/infrastructure/database/inMemory/repositories/verifyCode.repository.impl.ts`
- Подключение in-memory настроено в модуле БД: `src/infrastructure/database/database.module.ts` (провайдеры `UserRepository` и `VerifyCodeRepository` указывают на InMemory-реализации).
- Prisma в проекте установлен и частично подготовлен (`prisma/schema.prisma`, `PrismaService`), но не задействован на текущей стадии. Переход на PostgreSQL возможен через переключение провайдеров в `database.module.ts` и актуализацию репозиториев под Prisma.

Логирование и обработка ошибок
- Глобальный фильтр `AllExceptionsFilter` приводит ошибки к единому формату и логирует через `LoggerErrorService`
- Логи пишутся в директорию `logs/` (ротация файлов включена)
- Для ошибок БД предусмотрена типизация и маппинг кодов Prisma

Типичный цикл разработки
1) Запуск БД: `docker compose up -d`
2) Миграции: `yarn prisma migrate deploy`
3) Запуск сервиса: `yarn start:dev`
4) Проверка API в Swagger: http://localhost:3000/api/doc

Тестирование
- Юнит/интеграционные: `yarn test`, покрытие: `yarn test:cov`
- E2E: `yarn test:e2e`

Тесты (реализовано)
- `SendSmsVerifyCodeUseCase` (`src/core/useCases/authorization/send-sms-verify-code.use-case.spec.ts`):
  - **Неверный номер телефона** → `PhoneIsIncorrectException`
  - **Лимит в сутки (≤5 смс)** → `VerifyCodeSendingLimitExceededException`
  - **Повторная отправка чаще 1 раза в минуту** → `TimeToSendVerifyCodeAgainDidNotComeException`
  - **Успешная отправка** → возвращается 4-значный код
  - **Проверка сохранения сущности** → запись в репозитории с корректными полями (id, code, phone, checkAttempts, sendedAt)
- `VerifyCodeUseCase` (`src/core/useCases/authorization/verify-code.use-case.spec.ts`):
  - **Проверка без предварительной отправки** → `VerifyCodeIsIncorrectException`
  - **Истёк срок проверки (5 минут)** → `TimeToCheckVerifyCodeExceededException`
  - **Превышение количества попыток ввода (>5)** → `VerifyCodeCheckLimitExceededException`
  - **Инкремент счётчика попыток** → `checkAttempts` увеличивается до 5
  - **Верный код** → `verified: true`

Полезные команды Prisma (локально)
```bash
# создание новой миграции
yarn prisma migrate dev --name <change>

# просмотр состояния схемы
yarn prisma studio
```

Лицензия
UNLICENSED (внутренний проект)