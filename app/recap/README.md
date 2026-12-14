# Growit Recap API

The Spring BE exposes `/externals/recap/{room,video,push,link,track,shot,health}`. It forwards only those routes and the Recap protocol headers to the Node service bound to container loopback. Recap browser requests do not use Growit authentication cookies or tokens. Room seat keys continue to protect member-only data.

The API and Spring run in the same Lambda image. The Recap service initializes its own table in the Growit PostgreSQL database under an advisory lock. The existing Growit application and its Flyway migrations start independently. The production image requires PostgreSQL. Local tests may use an isolated file store. Set `RECAP_TEST_DATABASE_URL` to a disposable PostgreSQL database to run the integration test against Postgres.

The production CD reads the renderer HTTPS origin from `RECAP_VIDEO_API_BASE` in the GitHub `production` environment. Put Basic credentials in `RECAP_VIDEO_API_AUTH`, and a browser-facing access code in `RECAP_VIDEO_TEAM_CODE` if the renderer is team-only. When supplied, the renderer receives a completion callback on the public Growit BE. The renderer generates and stores MP4s. The Growit Lambda forwards input, status and range downloads.

Music capture reading (`/api/shot`) and AI letter replies use `ANTHROPIC_API_KEY`, which the production CD reads from `RECAP_ANTHROPIC_API_KEY` in the GitHub `production` environment. Without it, capture reading answers 503 and letter replies fall back to written templates.

Web Push uses `RECAP_VAPID_PUBLIC_KEY` and `RECAP_VAPID_PRIVATE_KEY` in the GitHub `production` environment. The default branch's scheduled workflow uses the repository secret `RECAP_CRON_SECRET` to deliver due room notifications and retry checking rendering progress. Public health reports which features are configured. iOS supports Web Push in an installed Home Screen web app. Native WebView background delivery requires native notification registration and a new app release.
