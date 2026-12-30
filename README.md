# kabiro.org

Bilingual (EN / DE) website, Trust Center, and technical documentation for **Kabiro — The sovereign software factory for enterprise teams**.

Built with Astro 7, Tailwind v4, self-hosted typography (`Newsreader`, `Sansita`, `Inter`, `IBM Plex Mono`), and Cloudflare Workers static assets. Zero cookies, zero third-party trackers, and full AI-agent readiness (`/llms.txt`, `/llms-full.txt`, and raw `.md` docs routes).

## Commands

```sh
bun install
bun run dev      # Local development server
bun run build    # Typecheck (astro check) + static production build
bun run preview  # Preview built site locally
bun run deploy   # Build + deploy to Cloudflare Workers (when authorized)
```

## Browser verification

Build the site, start a local preview server (`bun run preview -- --host 127.0.0.1 --port 4326`), and run the `ego-browser` smoke suite:

```sh
ego-browser nodejs < scripts/browser-smoke.mjs
```

The smoke script verifies English & German landing scenes, inactive-pane `inert` accessibility, Publish gating, wallpaper switching, Bento tabs, Trust Center filters, Docs rendering, 390px mobile layouts with zero horizontal overflow, and `prefers-reduced-motion`.

## License

Apache-2.0 — see [LICENSE](LICENSE).
