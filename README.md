# kabiro.org

Bilingual (EN / DE) website for **Kabiro — The Sovereign Open Software Factory**.

Built with Astro 7, Tailwind v4, native browser animations, self-hosted typography, and Cloudflare Workers static assets. No client-side UI framework, animation library, cookies, or third-party trackers.

The landing page follows one refund-approval example from requirement to delivery. Its walkthrough is explicitly illustrative: it never invokes agents or deploys software. Playback is opt-in, pauses off-screen, and stops before human delivery approval. Reduced-motion preferences disable decorative motion; every state remains available through buttons.

## Commands

```sh
bun install
bun run dev      # Local development server
bun run build    # Typecheck (astro check) + production build
bun run preview  # Preview built site locally
bun run deploy   # Build + deploy to Cloudflare Workers (when authorized)
```

## Browser verification

Build, start `bun run preview -- --host 127.0.0.1 --port 4326`, then run:

```sh
ego-browser nodejs < scripts/browser-smoke.mjs
```

Requires the locally authenticated Ego browser. The smoke check covers English/German, narrow screens, keyboard controls, demo stages, approval/reset, chapter selection, off-screen playback suspension, and reduced motion. Inspect screenshots in the browser task before finishing its printed TaskSpace. GitHub Actions builds and deploys `main`; browser checks run locally before publishing UI changes.

## License

Apache-2.0 — see [LICENSE](LICENSE).
