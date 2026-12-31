# Deploying to Afrihost (Node.js Application Manager, LiteSpeed)

This uses Next.js [standalone output](https://nextjs.org/docs/app/api-reference/config/next-config-js/output). Everything is built on your own computer. **Do not run NPM Install or a build on Afrihost.**

The startup file is the generated `server.js`, which [LiteSpeed documents for Next.js](https://docs.litespeedtech.com/lsws/cp/cpanel/cloudlinux/#nodejs-selection-with-nextjs-server). `server.cjs` is not used by this method, because standalone output cannot be combined with a custom server.

## Before you start: the preview subdomain

The build serves the site from the root of a domain, so the preview runs on `preview.gomatchmiles.com`. Do not add `basePath`, and do not change the `gomatchmiles.com` configuration.

1. In cPanel **Domains**, create `preview.gomatchmiles.com` if it is not already listed. Give it its own document root, not the main site's `public_html`.
2. In **Setup Node.js App**, edit the existing application and change its **Application URL** from `gomatchmiles.com/matchmiles-preview` to `preview.gomatchmiles.com` (leave the path empty).
3. Once the app is running, check **SSL/TLS Status** and run AutoSSL if the subdomain has no certificate.

## What to upload

In the application root, create a folder named `standalone`. Upload `matchmiles-standalone.zip` into that folder and extract it there. The ZIP has no enclosing folder: `server.js` is at its top level.

```
/home/<cpanel-user>/matchmiles-app/     <- application root
├── (existing files)
└── standalone/                         <- extract the ZIP here
    ├── server.js                       <- startup file
    ├── package.json
    ├── node_modules/                   <- includes the Linux image library
    ├── public/
    └── .next/                          <- hidden folder
        ├── server/
        └── static/
```

Do not extract the ZIP straight into the application root. CloudLinux manages its own `node_modules` link there, and the ZIP's `node_modules` folder would collide with it.

Turn on **Show Hidden Files** in File Manager to see `.next`.

## cPanel settings

| Setting | Value |
| --- | --- |
| Node.js version | 24.24.0 |
| Application mode | Production |
| Application root | `matchmiles-app` |
| Application URL | `preview.gomatchmiles.com` |
| Application startup file | `standalone/server.js` (currently `server.cjs`) |

If cPanel will not accept a startup file inside a subfolder, create `matchmiles-app/app.cjs` containing only `require("./standalone/server.js");` and use `app.cjs` as the startup file.

**Environment variables:** none are required. `server.js` sets `NODE_ENV=production` itself, and LiteSpeed supplies the connection, so do not set `PORT` or `HOSTNAME`. `NPM_CONFIG_INCLUDE=dev` is no longer needed and can be removed.

## Start or restart

1. Stop the application.
2. Upload and extract the zip.
3. Set the Application URL and startup file, then click **Save**.
4. Click **Start App** or **Restart**. You can instead create or update `matchmiles-app/tmp/restart.txt`.

## Verify

Open these on `https://preview.gomatchmiles.com`:

- `/`, `/sports`, `/sports/cricket`, `/sports/other-sports`
- `/world-cup-2027`, `/safari-holidays`, `/group-travel`
- `/contact?sport=cricket` (Cricket should be preselected)

Check that styling and photos appear. If the app fails, read `stderr.log` in the application root. Most photos still load from `images.unsplash.com`, so the server must be able to make outgoing HTTPS requests to it.

To go back, set the startup file to `server.cjs` again and restart. That restores the previous configuration, which was not working.

## Rebuilding the package

1. Run `npm ci`, then `npm run build`.
2. Copy `public` to `.next/standalone/public`, and `.next/static` to `.next/standalone/.next/static`.
3. Copy the contents of `.next/standalone`, including hidden files, into a new empty folder outside the repository.
4. A Windows build only includes the Windows image library. In that folder's `node_modules/@img`, remove `sharp-win32-x64` and add the Linux x64 packages `@img/sharp-linux-x64` and `@img/sharp-libvips-linux-x64`, using the versions in `package-lock.json` (`npm pack <name>@<version>`, then extract).
5. From inside that folder, zip its contents with a tool that stores `/` path separators (`tar.exe -a -cf ..\matchmiles-standalone.zip .next node_modules public package.json server.js` on Windows).

Never add `.env` files or secrets to the package.
