# Enkeym — Developer Portfolio

Персональный сайт Fullstack-разработчика с интерактивной 3D-графикой и анимированным интерфейсом.

**[Live demo](https://enkeym-site.vercel.app)**

## Возможности

- Интерактивные 3D-модели и переключение сцен на React Three Fiber.
- Анимации и адаптивные компоненты интерфейса.
- Форма обратной связи через серверный API.
- SEO: sitemap, метаданные и структурированные данные.
- Анализ размера сборки и поиск неиспользуемого кода.

## Стек

Next.js · React · TypeScript · Three.js · React Three Fiber · Framer Motion · Docker

## Архитектура

- `src/app/` — страницы, layout и обработчик API обратной связи.
- `src/components/` — интерактивные секции, 3D-сцены и UI.
- `src/lib/` — вспомогательные функции и структурированные данные.
- `public/` — статические ресурсы, включая GLB-модели.
- `Dockerfile`, `docker-compose.yml`, `nginx.conf` — конфигурация развёртывания.

## Локальный запуск

```bash
yarn install
cp .env.example .env.local
yarn dev
```

Откройте http://localhost:3000. Для отправки сообщений настройте переменные из `.env.example`; не храните реальные токены в Git.

## Проверки и сборка

```bash
yarn build
yarn analyze
yarn analyze:deadcode
```

Команды описаны в `package.json`. Для локального просмотра используйте `yarn dev`, для развёртывания — конфигурацию Next.js и Docker.
