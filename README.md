# О проекте
Внутренний микросервис регистрации и авторизации. Реализован по принципам Onion Architecture: слой домена, приложения (use cases), инфраструктуры (API, хранилище, логирование), общие утилиты. Документация API — Swagger.

# Структура папок
```text
user-service-onion/
  prisma/
    schema.prisma            # Схема БД (Prisma); В данный момент не используется
  src/
    app.module.ts
    main.ts

    common/

    core/                    # Доменный слой
      entities/              # Доменные сущности (User, VerifyCode)
      exceptions/            # Бизнес-исключения и коды ошибок
      repositories/          # Доменные репозитории
      services/              # Доменные сервисы (логика аутентификации и др.)
      useCases/              # Доменные юзкейсы

    infrastructure/          # Инфраструктурный слой
      api/                   # REST API (Контроллеры/DTO/стратегии)
        auth/                # Авторизация по телефону, выдача токенов
        profile/             # Профиль пользователя
      database/              # Реализации репозиториев
        inMemory/            # Текущая используемая in-memory реализация
        prisma/              # Сервис Prisma (заготовка)
      logger/                # Интеграция с winston, транспорт ошибок
      swagger/               # Конфигурация Swagger
```

## Примечания:

- База данных: по умолчанию задействована in-memory реализация (`src/infrastructure/database/inMemory/*`). Prisma в проекте установлена и частично подготовлена (`prisma/schema.prisma`, `PrismaService`), но не задействован на текущей стадии. Переход на PostgreSQL возможен через переключение провайдеров в `database.module.ts` и актуализацию репозиториев под Prisma.
- Обработка ошибок: глобальный фильтр `AllExceptionsFilter` нормализует ответы и логирует через `infrastructure/logger`.
- Версионирование API: заголовок `X-Api-Version`, глобальный префикс `/api`.

# Реализованные тесты
- **Команды запуска**: `yarn test`, покрытие: `yarn test:cov`
- **Тест-кейсы**:
  - `SendSmsVerifyCodeUseCase` (`src/core/useCases/authorization/send-sms-verify-code.use-case.spec.ts`)
    - Неверный номер телефона → `PhoneIsIncorrectException`
    - Лимит в сутки (≤5 смс) → `VerifyCodeSendingLimitExceededException`
    - Повторная отправка чаще 1 раза в минуту → `TimeToSendVerifyCodeAgainDidNotComeException`
    - Успешная отправка → 4-значный код
    - Сохранение сущности → корректные поля (id, code, phone, checkAttempts, sendedAt)
  - `VerifyCodeUseCase` (`src/core/useCases/authorization/verify-code.use-case.spec.ts`)
    - Проверка без предварительной отправки → `VerifyCodeIsIncorrectException`
    - Истёк срок проверки (5 минут) → `TimeToCheckVerifyCodeExceededException`
    - Превышение количества попыток (>5) → `VerifyCodeCheckLimitExceededException`
    - Инкремент счётчика попыток → `checkAttempts` до 5
    - Верный код → `verified: true`

# HTTP-заголовки API
Помимо совместимости и трассировки, они используются для корректного логирования ошибок и формирования диагностического контекста.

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

# Как запустить
1) Поднять инфраструктуру (Postgres + pgAdmin, опционально для БД):
```bash
docker compose up -d
```
2) Создать `.env` (пример ниже) и применить миграции (если используете Prisma/Postgres):
```bash
yarn prisma migrate deploy
```
3) Запустить сервис:
```bash
yarn start:dev
```
4) Swagger: http://localhost:3000/api/doc

Пример `.env`:
```env
# Postgres
DATABASE_URL="postgresql://root:root@localhost:5432/postgres?schema=public"

# JWT
JWT_ACCESS_SECRET=replace_me
JWT_REFRESH_SECRET=replace_me

# Сервисные переменные (логирование/трассировка)
SERVICE_ID=user-service-local
```

Дополнительно
- Полезные команды Prisma:
```bash
yarn prisma migrate dev --name <change>
yarn prisma studio
```
- Ссылки: Swagger UI — http://localhost:3000/api/doc, базовый префикс API — /api

# Лицензия
UNLICENSED (внутренний проект)