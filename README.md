# Welcome to Remix!

- [Remix Docs](https://remix.run/docs)

## Development

From your terminal:

```sh
npm run dev
```

This starts your app in development mode, rebuilding assets on file changes.

## Deployment

### Docker

Build and start the production container:

```sh
docker compose up --build -d
```

Open http://localhost:1005. The app listens on port 1005 inside the container,
and Docker publishes it on host port 1005.

Stop the container with `docker compose down`.

### Without Docker

First, build your app for production:

```sh
npm run build
```

Then run the app in production mode:

```sh
npm start
```

Now you'll need to pick a host to deploy it to.

### DIY

If you're familiar with deploying node applications, the built-in Remix app server is production-ready.

Make sure to deploy the output of `remix build`

- `build/`
- `public/build/`
