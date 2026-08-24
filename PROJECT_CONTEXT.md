# BioWave Project Context

## 1. Project Overview

BioWave Portal is a biometric identity, access-control, and security administration portal. The implemented modules cover device management, users, enrollment, attendance, access control, identification, payments, identity management, visitors, keyless access, safety deposit boxes, SIS, synchronization, activity/error logs, notifications, licensing, integrations, and administrative settings.

Core stack:

- Next.js `16.3.1` with the App Router
- React `19.2.8`
- TypeScript `^5`, with strict checking enabled
- Material UI `^9.3.1` with Emotion
- `@mui/material-nextjs` App Router cache integration
- `next/font/google` with Roboto
- ESLint 9 with Next.js presets

The project is currently a UI-focused portal. Several actions are placeholders and do not connect to a backend yet.

## 2. Folder Structure

- `app/`: Active Next.js App Router route tree. Each feature route generally contains a `page.tsx`; `app/layout.tsx` is the active root layout and `app/dashboard/layout.tsx` is a nested layout.
- `src/app/`: Contains a second `layout.tsx` that duplicates the root layout. It has no route directories or page files and is not the active route tree according to the generated routes. Treat this as an ambiguity and avoid adding routes here without confirming the intended architecture.
- `shared/components/`: Reusable UI components, organized into `layout/`, `dialogs/`, and `dashboard/`.
- `shared/components/layout/`: Application shell components such as `DashboardLayout`, `Header`, `Sidebar`, `SidebarItem`, `SidebarGroup`, `Breadcrumbs`, and `PageWrapper`.
- `shared/components/layout/sidebar/`: Sidebar navigation data and the BioWave logo asset constant.
- `shared/constants/`: Application and layout constants, including supported languages, header height, and sidebar width.
- `shared/theme/`: MUI palette, theme, typography, component overrides, and `ThemeRegistry`.
- `shared/types/`: Shared TypeScript types, including recursive sidebar navigation item definitions.
- `views/auth/`: Login-related presentation components, logos, and the interactive particle canvas.
- `views/dashboard/`: Main dashboard composition, orbit/center/background components, constants, and an index barrel export.
- `public/`: Static assets, including BioWave/Arana branding and SVG feature icons.
- `styles`: No separate styles directory was found. Global CSS is in `app/globals.css`.
- `.cursor/`: Repository-local Cursor rules. `AGENTS.md` contains repository-specific Next.js agent instructions; `CLAUDE.md` delegates to it.

## 3. Routing Pattern

Routing uses the Next.js App Router. Physical routes are lower-case feature directories under `app/`, with `page.tsx` files. The root route in `app/page.tsx` redirects to `/dashboard`.

The global root layout is `app/layout.tsx`. It loads Roboto, global CSS, the MUI `ThemeRegistry`, and `DashboardLayout`. The dashboard route has an additional `app/dashboard/layout.tsx`, which renders `PageWrapper` with padding disabled. Most other routes inherit the root layout directly.

The application shell is omitted for `/login` and locale-prefixed login paths. `DashboardLayout` otherwise renders a permanent desktop sidebar, a temporary mobile drawer, the header, and the scrollable main content column.

Locale support is implemented with rewrites in `next.config.ts`, not with a physical `[locale]` route segment. Supported locale codes are `ar`, `en`, `jpn`, and `fr`:

- `/:locale` rewrites to `/dashboard`
- `/:locale/:path*` rewrites to the corresponding unprefixed path

`Header`, `Breadcrumbs`, and sidebar leaf links detect locale prefixes with regular expressions and preserve them when generating navigation targets. There is no translation system; labels remain hard-coded in English and the language menu currently changes the URL only.

The route tree also includes `/admin/notification`, `/notification/list`, and `/notifications/general/system`, which are separate notification-related destinations.

## 4. UI and Styling Conventions

MUI is the primary UI library. Components use MUI primitives such as `Box`, `Stack`, `Container`, `Typography`, `Drawer`, `List`, `Menu`, and `Dialog`, with styling expressed primarily through the `sx` prop. Do not assume Tailwind is the UI styling system: Tailwind/PostCSS packages are installed, but the inspected application components use MUI styling.

MUI setup is centralized in `shared/theme/ThemeRegistry.tsx`:

- `AppRouterCacheProvider` integrates MUI with the Next.js App Router.
- `ThemeProvider` selects either `lightTheme` or `darkTheme` from `shared/theme/theme.ts`.
- `CssBaseline` is rendered inside the provider.
- A custom React color-mode context exposes `mode` and `toggleColorMode` through `useColorMode()`.
- The selected mode is persisted in `localStorage` and in the `biowave-color-mode` cookie. The server root layout reads the cookie before rendering, preventing a light-theme flash on reload.

`shared/theme/palette.ts` defines separate light and dark palettes, including custom `sidebar`, `dashboard`, and `header` palette sections through MUI module augmentation. `shared/theme/typography.ts` defines Roboto-based type styles, and `shared/theme/components.ts` contains component defaults/overrides. The default shape radius is 8px.

Use theme values through the callback form of `sx`, for example `sx={(theme) => ({ color: theme.palette.sidebar.text })}`, especially for custom palette sections and light/dark-sensitive colors. MUI icons and Material Symbols are both used. Material Symbols are loaded in the root layout and rendered by sidebar icon helpers.

## 5. Key Shared Components

- `shared/components/layout/DashboardLayout.tsx`: Owns the responsive application shell, mobile drawer state, header placement, and scrollable content region.
- `shared/components/layout/Header.tsx`: Renders menu access, routing-aware breadcrumbs, notification navigation, light/dark mode control, user profile menu, language menu, and dialog launchers.
- `shared/components/layout/Sidebar.tsx`: Renders the permanent desktop Drawer and temporary mobile Drawer, including the BioWave logo and navigation content.
- `shared/components/layout/SidebarItem.tsx`: Renders leaf navigation items, active states, locale-aware targets, and icons.
- `shared/components/layout/SidebarGroup.tsx`: Renders recursive collapsible sidebar groups and their child items.
- `shared/components/layout/Breadcrumbs.tsx`: Derives breadcrumb labels and parent links from the current pathname. Home links to `/dashboard` or the current locale's dashboard; the last segment is rendered as the active item.
- `shared/components/layout/PageWrapper.tsx`: Provides a reusable page sizing/padding wrapper.
- `shared/components/dialogs/ChangePasswordDialog.tsx`: Local password form and validation UI; backend integration is not implemented.
- `shared/components/dialogs/AboutDialog.tsx`: Displays application/version and attribution information.
- `shared/components/dialogs/LogoutConfirmDialog.tsx`: Confirms navigation to login; it does not clear an authenticated session.
- `shared/components/dashboard/StatCard.tsx`: Reusable metric card with value, optional subtitle, progress, and semantic color support.
- `shared/components/layout/sidebar/sidebar.constants.ts`: Data-driven recursive navigation definition and `BIOWAVE_LOGO_SRC`.

## 6. State Management

No external state-management or data-fetching library is declared. There is no Redux, Zustand, React Query, SWR, GraphQL, or API route implementation in the inspected project.

State is managed with React hooks and the custom color-mode context:

- `DashboardLayout` owns mobile sidebar open/close state.
- `Header` owns profile/language menu anchors, dialog visibility, and consumes color-mode context.
- `SidebarGroup` owns expanded/collapsed state for navigation groups.
- `LoginForm` owns form fields and password visibility.
- Feature pages own small local UI selections, such as the sync dashboard time window.
- Theme mode is shared through `ColorModeContext`, persisted with `localStorage` plus the `biowave-color-mode` cookie.

The login form currently logs entered values and navigates to the dashboard; it is not connected to authentication. Logout, auto-sync, and change-password actions also contain UI-only behavior or TODOs for backend/session integration.

## 7. Naming and Code Conventions

- React component files use PascalCase names and generally default-export a PascalCase component, for example `Dashboard.tsx` and `Sidebar.tsx`.
- Route directories and most route segments are lower-case. `unAuth/Log` is an explicit exception with capitalization.
- Constants use uppercase snake case, such as `SIDEBAR_WIDTH`, `HEADER_HEIGHT`, and `SIDEBAR_NAV_ITEMS`.
- Props are described with local TypeScript `interface` declarations and typed as `React.ReactNode` where appropriate.
- Components are usually functional components. Client components explicitly begin with `'use client';` when they use hooks, browser APIs, or event handlers.
- Imports use the `@/*` alias, mapped to the repository root in `tsconfig.json`.
- Navigation data is typed and recursive through `SidebarNavItem`; prefer extending the data model over duplicating sidebar markup.
- Keep styling local to the component with MUI `sx`, preserve existing responsive breakpoints, and consume palette values from the active theme.

## 8. Known Patterns to Follow

- New feature pages generally use a MUI `Container`, an outer `Box` with margins, and a `Typography` heading. Many feature pages are currently placeholders with `Coming Soon` or `TODO: implement`; do not infer backend behavior from their presence.
- Put shared application chrome in `shared/components/layout/` and keep route-specific content in `app/<feature>/page.tsx` or reusable feature compositions under `views/`.
- Use `Breadcrumbs` rather than hard-coded breadcrumb text. It derives parent paths from the URL and supplies locale-aware links.
- Use `next/link` for declarative navigation where possible. For event-driven menu actions, the existing header uses `useRouter().push()` and explicitly preserves the current locale prefix.
- Add sidebar entries to `shared/components/layout/sidebar/sidebar.constants.ts`; use nested `children` for collapsible groups and provide either a Material Symbols name or an image icon path.
- Use the existing `DashboardLayout` shell and do not mount another Navbar/Sidebar in individual pages.
- For theme-aware UI, consume `useColorMode()` for toggling and `theme.palette.mode` or the custom palette sections inside `sx`. Do not instantiate a second MUI `ThemeProvider` in a page.
- Preserve the distinction between server and client components. Root layouts may read cookies with `next/headers`; components using hooks or browser APIs must remain client components.
- Validate changes with `npm run build`. `npm run lint` runs ESLint but currently reports an existing `SidebarGroup` `setState`-inside-effect error along with unrelated warnings.

## Commands

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Verified Ambiguities and Caveats

- `app/` is the active route tree; `src/app/layout.tsx` duplicates the root layout but currently has no route files. Confirm intent before changing or removing it.
- `README.md` is still the create-next-app template and incorrectly describes Geist, while the implementation uses Roboto and BioWave-specific components.
- Locale support preserves URL prefixes in some shared navigation paths, but several dashboard links and the sidebar logo use direct unprefixed links. Preserve the local behavior unless intentionally normalizing locale handling.
- Dashboard metadata exists in `views/dashboard/constants.ts` but is not currently exported by `app/dashboard/page.tsx`.
- The application has no verified backend API/authentication/data layer yet; many screens are presentation scaffolds.
