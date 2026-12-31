# Deployment Guide - Cat Collector

## Live Site

🌐 **Production URL**: <https://cats.andernet.dev>

## Hosting Platform

**Cloudflare Workers**, as a Worker (a small Cloudflare program) named `cats-site` that only serves the files in
`public/`. No server code runs, so there is nothing to bill: Cloudflare serves files like these for free.

It deploys with `cf`, Cloudflare's command line tool. [CF_GUIDE.md](CF_GUIDE.md) has the commands.

The game moved here from Cloudflare Pages on December 31, 2026. The old Pages project, `cat-collector`, still has its
last version, but it no longer builds from this repository.

## Deployment Process

### Automatic Deployment

A push to `main` goes live by itself, and every other branch gets a test copy. Cloudflare does both, with the commands
under **Settings** → **Builds** on the `cats-site` Worker:

- Build command: none. There is nothing to build.
- Deploy command: `npx cf deploy ./public`
- Preview command: `npx cf previews deploy ./public`

### Manual Steps

```bash
# 1. Test locally
npm run dev            # http://localhost:8000

# 2. See what would be sent, without sending it
npx cf deploy ./public --dry-run

# 3. Put it live
npm run deploy
```

## Features

### ✅ Enabled Features

- **SSL/TLS**: Automatic HTTPS certificate
- **Global CDN**: Fast loading worldwide
- **Auto-deployment**: Push to deploy
- **Preview deployments**: Branch previews available
- **Custom domain**: cats.andernet.dev
- **Analytics**: Cloudflare Web Analytics (optional)
- **No build step**: Pure vanilla JS, HTML, CSS

### 🚀 Performance

- **No bundling** needed
- **No transpilation** needed
- **No node_modules** to deploy
- Static files served directly from CDN
- Browser caching with version query strings

## Rollback

If you need to rollback to a previous version:

1. Go to Cloudflare Dashboard → Workers & Pages → cats-site
2. Click **Deployments** tab
3. Find the version that worked
4. Click **"..."** → **Rollback**

Or via git:

```bash
# Revert to previous commit
git revert HEAD
git push origin main
```

## Cache Invalidation

The game uses version query strings for cache busting:

```html
<link rel="stylesheet" href="styles.css?v=2.3.2">
<script src="game.js?v=2.3.2"></script>
```

When releasing a new version:

1. Update version numbers in `public/index.html`
2. Commit and push
3. Cloudflare automatically serves new files

## Custom Domain Setup

Current setup:

- **Domain**: cats.andernet.dev
- **DNS**: Managed by Cloudflare
- **SSL**: Auto-provisioned Let's Encrypt certificate
- **Status**: ✅ Active

## Monitoring

### Check Deployment Status

1. Visit: <https://dash.cloudflare.com/>
2. Navigate to: Workers & Pages → cats-site
3. View: Recent deployments and logs

### Check Live Site

- **Production**: <https://cats.andernet.dev>
- **Health check**: Verify game loads and dialogs work

## Troubleshooting

### Deployment Failed

- Check Cloudflare dashboard for error logs
- Verify git push succeeded: `git status`
- Check the build logs under the Worker's **Deployments**

### Changes Not Showing

- **Hard refresh**: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
- **Clear cache**: Browser DevTools → Network tab → "Disable cache"
- **Check version**: Look at query strings in Network tab
- **Verify deployment**: Check Cloudflare dashboard for successful deployment

### Dialog Issues

- Verify `dialog[open]` CSS rules are present
- Check that dialogs are outside `<main>` container
- Test with browser DevTools console: `document.querySelectorAll('dialog')`

## Version History

### v2.3.2 (2025-10-03) - Current

- ✅ Web Audio API sound system
- ✅ Dialog display hotfix
- ✅ Custom domain deployment
- 🌐 **Live**: <https://cats.andernet.dev>

### Previous Versions

See [CHANGELOG.md](../CHANGELOG.md) for full version history

## Future Enhancements

Potential Cloudflare features to explore:

- **Analytics**: Enable Cloudflare Web Analytics
- **Functions**: Add Cloudflare Functions for leaderboards
- **D1 Database**: Store global high scores
- **R2 Storage**: Host assets if needed
- **Workers**: Add API endpoints for multiplayer features

## Support

- **Cloudflare Docs**: <https://developers.cloudflare.com/workers/static-assets/>
- **GitHub Issues**: Use repository issues for bug reports
- **Local Development**: `python -m http.server 8000 --directory public`

---

**Note**: No CI/CD pipeline needed! Pure vanilla JavaScript means instant deployment. 🚀
