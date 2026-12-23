# Nikita Korolev · 3D portfolio

[Visit the portfolio](https://enkeym-site.vercel.app)

My personal site combines a React interface with interactive Three.js scenes. Visitors can rotate models, switch between services and send a message without leaving the page.

**Next.js 16 · React 19 · TypeScript · React Three Fiber · Drei · Framer Motion**

## Inside the site

- [3D scenes](src/components/services/) share a canvas. Switching services changes the active GLB model while the viewer keeps handling drag and rotation.
- [Section navigation](src/app/SectionScroll.tsx) handles wheel and touch input, respects reduced motion and lets form fields scroll normally.
- [The contact form](src/components/contact/Contact.tsx) submits to a [Next.js route](src/app/api/contact/route.ts) that checks required fields and forwards messages to Telegram. Credentials stay on the server.

## Run locally

Use Node.js 20 and Yarn.

```sh
yarn install
yarn dev
```

Open [localhost:3000](http://localhost:3000). The 3D scenes work without credentials. To enable contact delivery, set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in `.env.local` and restart the server.

## Check the build

| Command | Purpose |
| --- | --- |
| `yarn build` | Build the Next.js application and generate the sitemap. |
| `yarn analyze` | Inspect the bundle size. |
| `yarn analyze:deadcode` | Find unused files and exports with Knip. |
| `yarn validate:manifest` | Validate the web app manifest. |
| `yarn check:links` | Check links against the running local server. |

The [Dockerfile](Dockerfile) packages the standalone Next.js build. For a self-hosted deployment, adapt the domain and TLS paths in [nginx.conf](nginx.conf) and provide the Telegram variables to the application container at runtime.
