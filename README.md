# Shubh’s portfolio

Use Node 20.19+ or 22.12+. Run `npm ci`, then `npm run dev`. Run `npm run lint` and `npm run build` before deploying the dist directory. Serve directory indexes so /web resolves to web/index.html.

The cinematic page uses native document sections and a demand-rendered React Three Fiber canvas. ScrollTrigger and Lenis control the camera. The Classic edition is prerendered by Vite and skips the scene bundle. Both read src/content.ts. Edit the device illustration kit in src/kit.ts and the screen graphics in src/graphics.ts. The lighting, key legends and materials are in src/studio.ts. Each public WebP is a transparent render of its chapter, used as the arrival poster or as a lazy-loaded Classic illustration.

The scene targets eight draw calls, 40,000 triangles and 450 KiB compressed for the initial tour including the lazy renderer. Hardware frame rates require testing on physical devices.

For the GitHub Pages project URL, run `npm run build:pages` and publish the contents of `dist/pages` to the root of the `publish` branch. Keep the regular `npm run build` output for a domain root.

For the motion regression check, install Chromium with `npx playwright install chromium`, start `npm run preview`, then run `npm run test:motion` in a second terminal. To check a deployed build, pass its full URL after `--`. Set `CHROME_PATH` to use an existing Chromium executable.
