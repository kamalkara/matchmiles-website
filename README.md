This is the goMatchMiles/MatchMiles Experiences Next.js website, built with the App Router and TypeScript.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Phase 3 routes

- `/sports` and `/sports/[slug]`
- `/world-cup-2027`
- `/safari-holidays`
- `/group-travel`
- `/contact`

World Cup and travel package enquiries currently hand off to the existing contact placeholder with category, package or programme parameters. Form submission and email integration are intentionally deferred to a later phase.

## Image sources

Photos in `public/images` are from Wikimedia Commons and are free to use without attribution:

- [johannesburg-skyline.jpg](https://commons.wikimedia.org/wiki/File:Johannesburg_cbd.jpg) (CC0)
- [sun-city-lost-palace.jpg](https://commons.wikimedia.org/wiki/File:A_-_sun_city_-_the_lost_palace_pool.JPG) (public domain)
- [kruger-elephants.jpg](https://commons.wikimedia.org/wiki/File:Kruger_National_Park,_Part_I_-_Kruger3647.jpg) (CC0)

## Self-hosting with cPanel

> For Afrihost, follow [DEPLOY-AFRIHOST.md](./DEPLOY-AFRIHOST.md) (standalone package). It replaces the `server.cjs` steps in this file.

The site requires a Node.js server; copying only static files does not support all
its features. For CloudLinux's Node.js app manager, `server.cjs` is a Passenger
entry point. Keep the application directory outside the public web root, install
dependencies and run `npm run build` on the Linux host before routing public
traffic to it. Use production mode and the Node.js version supported by Next.js.
Back up existing web files and settings before changing the domain's routing.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## cPanel deployment steps

The production entry point is `server.cjs`. In cPanel's Setup Node.js App:

1. Create the application outside the public web root.
2. Choose a Node.js version supported by Next.js 16.
3. Set the application startup file to `server.cjs`.
4. Upload the project, run `npm install`, and run `npm run build`.
5. Start or restart the application.
6. Map the application to `gomatchmiles.com` and enable HTTPS/SSL.
