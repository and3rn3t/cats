# cf Guide

`cf` is Cloudflare's command line tool. It replaced Wrangler, the older one. It comes with `npm install`, so run it
as `npx cf`.

Settings are in [`cloudflare.config.ts`](../../cloudflare.config.ts): the Worker's name, the address, and which page
to show when an address doesn't exist. Response headers are in [`public/_headers`](../../public/_headers).

## Sign in

```bash
npx cf auth login      # once per computer; it doesn't use an old Wrangler sign-in
npx cf auth whoami     # who is signed in
```

## Deploy

| Command | What it does |
| --- | --- |
| `npx cf deploy ./public --dry-run` | Checks everything and sends nothing |
| `npm run preview` | Puts a test copy on its own address and prints it |
| `npm run deploy` | Puts the game live at cats.andernet.dev |

`npm run deploy` always goes live. With Wrangler, the same command could make a test copy, depending on the branch.

## Look around

```bash
npx cf workers deployments list --worker cats-site    # what went live, and when
npx cf cli search "roll back a Worker"                # find a command by what it does
```

## Links

- [cf documentation](https://developers.cloudflare.com/cf/)
- [Serving files from a Worker](https://developers.cloudflare.com/workers/static-assets/)
