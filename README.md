# Auth Screen App

Приложение с экраном авторизации и двухфакторной аутентификацией.

## Установка и запуск

1. Установите зависимости:
```bash
npm install
```

2. Запустите приложение:
```bash
npm start
```

3. Откройте http://localhost:3000 в браузере.


# 🧪 Тестирование
## 🔐 Логин

| Сценарий | Email | Пароль | Результат |
|----------|-------|--------|-----------|
| ✅ **Успешный логин** | `любой email` | `любой пароль` | Переход к 2FA |
| ❌ **Ошибка авторизации** | `error@test.com` | `любой` | Ошибка входа |
| 🌐 **Сетевая ошибка** | `network@test.com` | `любой` | Ошибка сети |

## 🔢 Двухфакторная аутентификация (2FA)

| Код | Описание | Результат |
|-----|----------|-----------|
| `123456` | ✅ **Успешная верификация** | Успешный вход |
| `111111` | ❌ **Неверный код** | Поля краснеют + "Invalid code" |
| `222222` | ⏰ **Истекший код** | Появляется кнопка "Get new" |
| `333333` | 🌐 **Сетевая ошибка** | Ошибка соединения |
| `⏳ 30 сек` | ⌛ **Истечение времени** | Автоматически появляется "Get new" |

## 🛠 Технологии

- ![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react) **React 18**
- ![TypeScript](https://img.shields.io/badge/TypeScript-4.9-3178C6?style=flat&logo=typescript) **TypeScript**
- ![React Query](https://img.shields.io/badge/React_Query-5.0-FF4154?style=flat&logo=react-query) **React Query**
- ![React Hook Form](https://img.shields.io/badge/React_Hook_Form-7.47-EC5990?style=flat&logo=reacthookform) **React Hook Form**



# Дополнительные файлы (опционально)
### .env (если нужны переменные окружения)
