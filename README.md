# amo-tools

Tools and links from AMO Studio.

## Links

- AMO Studio: https://amo-studio.pages.dev
- Abd Elaal: https://abd-elaal.nzmly.com

## Sales agent

An Arabic sales-agent MVP is available in [`sales-agent/`](sales-agent/). Run it locally with:

```sh
cd sales-agent
npm ci
npm run dev
```

Build the static site into `docs/sales-agent/` with `npm run build`.

The app includes a product catalog, scripted Arabic sales replies, lead tracking, CSV export, and a sales status workflow. Products, leads, and conversations are saved in the current browser only. This version does not connect to a hosted AI model, WhatsApp, email, payments, or a shared database; connect those services before using it as a production multi-user sales system. Reset demo data from the sidebar.

The public GitHub Pages preview is available at `https://abdelaalmoustafaofficial-byte.github.io/amo-tools/sales-agent/` after Pages is enabled with the `main` branch and `/docs` folder.
