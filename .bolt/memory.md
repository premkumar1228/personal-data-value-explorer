# Project memory

## Product intent & audience

- App named "Hushh" — a dashboard-style product with Dashboard, Insights, Profile, plus Landing, Login, and Signup screens; includes a calculator widget on the Dashboard.
- Audience expects a polished, production-ready full app (see `.bolt/prompt` for global instructions).

## Brand personality & voice

- Shows a "Powered by Hushh" badge on the landing page — co-branding/partnership flavor.

## Visual design & UX direction

- Theme system: class-based dark mode driven by a sun/moon toggle in the top navigation bar; preference persists across visits (stored client-side, no tokens involved).
- Default startup theme: dark mode.
- Light theme: white cards, soft gray page backgrounds, dark text. Dark theme preserves the original dark design.
- Layout: top navigation bar with mobile menu; shared app shell wraps Dashboard/Insights/Profile; standalone Landing/Login/Signup screens.
- All text must auto-adapt to theme with sufficient contrast in both modes: body/labels/captions switch between dark-gray-on-light and light-gray-on-dark; accent elements (checkmarks, info icons, links, form field icons) get deeper shades in light mode.
- Signature styling: gradient headline/number text (e.g., money figures like the green monthly value). Use shared theme-aware gradient utilities defined in the stylesheet rather than per-element colors — bright 400-shade gradients in dark mode, deeper shades in light mode.
- Error/status messages: light red background with dark red text in light mode; previous style in dark mode.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind CSS, lucide-react icons (per `.bolt/prompt`; no extra UI/icon packages).
- Fixed theme toggle: root cause was Tailwind lacking `darkMode: 'class'` config plus every screen hardcoding dark colors. Solution: class-based dark mode and light styling with `dark:` variants across all screens.
- Theme-aware font contrast: root cause was headings/money figures using bright 400-shade colors meant for dark backgrounds — nearly invisible on white. Solution: centralized theme-aware gradient utilities in the stylesheet + audited all text/icons for `dark:` variants.
- Accessibility/utility: watch for white-on-light issues (e.g., "Powered by Hushh" badge, gradient numbers, faint icons) and duplicate Tailwind classes.

## Open questions & assumptions

- Assumes theme preference persistence via localStorage-style storage (no backend involvement).
- Dark mode design was the original baseline; light theme palette (esp. gradient shades) is inferred and may need refinement.