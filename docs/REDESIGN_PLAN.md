# CricoTweet UI Redesign — Phased Plan

Source mockups: `CricoTweet Cricket Social App UI Mockup.png`, `CricoTweet Cricket Social App Showcase.png`, `CricoTweet Cricket App UI Collage.png`.
Background: plain white (`#FFFFFF` page, very light blue-grey cards/inputs) until Phase 9 (background image).

> **Caveat:** the server source is **not in this repo** (`server/` only has `node_modules`). Everything marked *needs backend* below is based on the API calls the client makes today. Check each one against the real server before you start that phase.

---

## Status tracker

Update this table at each step. **Done = PR merged into `main`.**

| Phase | Name | Branch | Status | PR | Done on |
|---|---|---|---|---|---|
| — | Prerequisite: merge login redesign | `feature/login-redesign` | ✅ Done | #3 | 2026-12-05 |
| **Part A — UI for features we already have** |||||
| 1 | Design foundation | `feature/redesign-01-foundation` | ✅ Done | #4 | 2026-12-05 |
| 2 | App shell and navigation | `feature/redesign-02-app-shell` | ✅ Done | #5 | 2026-12-05 |
| 3 | Feed and post card | `feature/redesign-03-feed` | ✅ Done | #6 | 2026-12-05 |
| 4 | Post detail and comments | `feature/redesign-04-post-detail` | 🟦 In progress | | |
| 5 | Create post | `feature/redesign-05-create-post` | ⬜ Not started | | |
| 6 | Profile and Edit Profile | `feature/redesign-06-profile` | ⬜ Not started | | |
| 7 | Notifications | `feature/redesign-07-notifications` | ⬜ Not started | | |
| 8 | Find Friends and Search | `feature/redesign-08-search-friends` | ⬜ Not started | | |
| 9 | Background image | `feature/redesign-09-background` | ⬜ Not started | | |
| 10 | Performance: dynamic imports | `feature/redesign-10-performance` | ⬜ Not started | | |
| **Part B — New features (backend needed)** |||||
| 11 | Social graph extensions | `feature/redesign-11-social-graph` | ⬜ Not started | | |
| 12 | Rich composer | `feature/redesign-12-rich-composer` | ⬜ Not started | | |
| 13 | Hashtags and Trending | `feature/redesign-13-hashtags-trending` | ⬜ Not started | | |
| 14 | Messages | `feature/redesign-14-messages` | ⬜ Not started | | |
| 15 | Match Center | `feature/redesign-15-match-center` | ⬜ Not started | | |
| **Final** |||||
| 16 | Auth screens to TypeScript | `feature/redesign-16-auth-typescript` | ⬜ Not started | | |

Status values: ⬜ Not started · 🟦 In progress · 🟨 In review (PR open) · ✅ Done (merged)

---

## How to run a phase

When the instruction is **"run Phase N"**, follow these steps.

> **Commits are made by the developer only.** Claude stages files (`git add`) and suggests a commit message, but never runs `git commit` or `git push` and never opens a PR. Creating the phase branch (step 2) is allowed.

1. **Check the gate.** Phase N−1 must be ✅ Done. If it is not merged yet, stop and ask. Do not stack branches silently.
2. **Create the branch.**
   ```sh
   git checkout main && git pull
   git checkout -b <branch from the tracker>
   ```
   The working tree must be clean first. If it isn't, stop and ask.
3. **Set the status** to 🟦 In progress in the tracker.
4. **Test plan (TDD):** write the phase's test scenarios into its section, marked *awaiting approval*. **Stop here until the scenarios are approved.**
5. **Red:** write the approved tests with React Testing Library. Run them, confirm they fail for the right reason, then **stage** them and hand over for commit (suggested message: `test: …`).
6. **Green:** build only what the phase's section lists, until the tests pass. Refactor while they stay green. **Stage** each small, logical step and hand over for commit, with a suggested message.
7. **Verify:**
   - `npx tsc --noEmit`, `CI=true npm test -- --watchAll=false` and `npm run build` all pass.
   - Every new file is `.ts`/`.tsx` and in the new structure (see [Code standards](#code-standards)).
   - The `features/old/` code this phase replaced is **deleted**. The originals stay on the `old-design` branch.
   - The "Exit" criteria for the phase are checked at mobile (≤480px), tablet and desktop widths.
   - Dark mode is checked too (D4).
8. **Open a PR** to `main` (only when asked): one reviewer minimum, CI green, staging check. Set the status to 🟨 In review and fill in the PR link.
9. **After the merge:** set the status to ✅ Done and fill in the date.

---

## Decisions (locked)

| # | Topic | Decision |
|---|---|---|
| D1 | Mobile bottom nav | **Home · Search · ➕ · Chats · Profile.** Notifications become a 🔔 icon in the top header, beside the profile avatar. Bookmarks move into Profile as a tab. Until Messages exists (Phase 14), the **Chats tab is hidden** and the bar shows Home · Search · ➕ · Profile. No dead tabs. |
| D2 | Profile tabs | **Posts · Replies · Likes · Bookmarks.** Part A ships **Posts and Bookmarks** only. Replies and Likes are added in Phase 11, when the backend supports them. Bookmarks is only visible on your own profile. |
| D3 | Edit profile | **Full page** at `/settings/profile`. This replaces `EditProfileModal`. |
| D4 | Dark mode | **Keep it.** Every token needs a light and a dark value, and every phase is checked in both modes. |
| D5 | Logo | **Current CricoTweet logo**: the white `RiChatSmileFill` icon on a blue rounded badge plus the "CricoTweet" wordmark (`features/auth/AuthLayout.jsx:32`). Not the bird in the mockups. |
| D6 | Mockup photos and logos | **For development only.** In production, avatars, covers and post media come from user uploads. Do not commit player photos or ICC/IPL logos into `public/` or `src/`. |

---

## What already exists (reskin only) vs what is new

**Legend:** ✅ exists → UI change only · 🟡 partial → UI change plus a small client or server change · ❌ new feature (needs backend)

| Mockup element | Status | Current code | Phase |
|---|---|---|---|
| Home feed list | ✅ | `features/feed/Feeds.jsx`, `FeedPage.jsx`, `utils/post/*` | 3 |
| Post card (avatar, name, handle, time, text, image) | ✅ | `utils/post/Post.jsx`, `PostUser`, `PostDate`, `PostDescription` | 3 |
| Like (count + red heart) | ✅ | `utils/buttons/Like.js`, `servercalls/postLike.js` | 3, 4 |
| Comment count + comments screen | ✅ | `utils/buttons/Comment.js`, `posts/PostPage.jsx`, `Comment.jsx`, `Reply.jsx` | 4 |
| Like on a comment | ✅ | `likeComment` in `servercalls/postLike.js` | 4 |
| Bookmark a post / bookmarked posts | ✅ | `utils/buttons/Bookmark.js`, `navigation/BookMarksPage.jsx`, `profile/BookmarkPosts.jsx` | 3, 6 |
| Notifications list (follow, like, comment, new post) | ✅ | `features/notification/*`, `notificationType.js` | 7 |
| Profile (own and other): name, @handle, bio, following/followers counts | ✅ | `profile/ProfileDetails.jsx`, `UserDetails.jsx`, `navigation/FollowersAndFollowing.js` | 6 |
| Profile tabs Posts + Bookmarks | ✅ | `profile/Headers.jsx` (plain `Text`, not Chakra `Tabs`) | 6 |
| Follow / Following button | ✅ | `user/FollowButton.jsx` | 6, 8 |
| Edit profile: name, bio | ✅ | `profile/EditProfileModal.jsx` + `inputFields/*` | 6 |
| Find Friends (suggested users) | ✅ | `user/DiscoverPeople.jsx`, `UsersToFollow*.jsx` | 8 |
| Search Friends (Users tab) | ✅ | `user/SearchPage.jsx`, `SearchBox`, `SearchedUserList` (`/user/searchedUser`) | 8 |
| Create post: text + one image + emoji | ✅ | `tweet/AddNewTweet.jsx`, `Compose`, `ImageUpload` (Cloudinary), `ShowEmoji` | 5 |
| Desktop left sidebar | ✅ | `navigation/NavDetails.jsx`, `view/BrowserLeftSideBar.jsx` | 2 |
| Desktop right rail "Suggested for you" + search | ✅ | `view/BrowserRightSideBar.jsx` | 2, 8 |
| Dark mode toggle | ✅ | `header/ColorModeSwitcher.jsx` | 1 |
| Retweet count | 🟡 | `utils/buttons/Retweet.js` shows a **count only**. There is no retweet action. | 3 (UI), 11 (action) |
| Notification "Follow back" button | 🟡 | Reuse `FollowButton` inside the follow notification row. | 7 |
| Notification filter tabs (All/Likes/Comments/Follows) | 🟡 | Filter on the client by `notification_type`. No API change. | 7 |
| Character counter `0/280` | 🟡 | Client only. Confirm the server enforces the same limit. | 5 |
| Share icon on post | 🟡 | Web Share API (`navigator.share`) with a copy-link fallback. No backend. | 3 |
| Verified badge | 🟡 | Needs an `isVerified` field on the user (server). | 11 |
| Profile location, website, "Joined 2021" | 🟡 | `createdAt` is probably present already. Location and website need new user fields. | 6 (joined), 11 (rest) |
| Avatar / cover upload (camera icon) | 🟡 | The Cloudinary upload already exists for posts. Reuse it, plus server fields. | 11 |
| Profile Replies / Likes tabs | ❌ | Needs endpoints for posts the user liked or commented on. | 11 |
| Feed tabs Following / Trending / Matches | ❌ | `/feeds` is a single feed. | 11, 13, 15 |
| Hashtags (clickable) + Trending Topics | ❌ | Needs hashtag parsing, indexing and a trending endpoint. | 13 |
| Search Posts tab | ❌ | Needs a post search endpoint. | 13 |
| Mention notifications (`@user`) | ❌ | Needs mention parsing and a new notification type. | 11 |
| Multiple images, video, poll, tag people, location, visibility | ❌ | Each is a separate server feature. | 12 |
| Messages / Chats | ❌ | Needs real-time infrastructure, new models and an auth review. | 14 |
| Match Center + Live Match widget | ❌ | Needs a third-party cricket data API, which requires IT/Security and vendor approval. | 15 |
| Bookmarks "Users" tab | ❌ | Bookmarking users is a new concept. **Not planned.** | — |

---

## Code standards

> **Status: agreed 2026-12-05.**

The old design and code are kept on the **`old-design`** branch, so deleting migrated files on the redesign branches loses nothing.

### Folder structure
The target layout is documented in the [README](../README.md#project-structure).

Rules:
- **Feature-first:** code used by one feature lives inside that feature. Code moves to `components/` or `lib/` only once a **second** feature needs it.
- **No re-export barrels for third-party libraries.** Import from `@chakra-ui/react`, `react-redux` and so on directly. The old `import { Box, useSelector } from '.'` pattern is not carried over.
- **Old code is parked, not converted.**
  - Phase 1 moves every old feature folder to `features/old/` unchanged (only broken import paths are fixed).
  - New screens are written **from scratch in TypeScript** in `features/<feature>/`.
  - **Only the API calls are reused.** Their endpoints and payloads are copied into a typed `features/<feature>/api.ts`.
  - When a phase's new screens replace the old ones, delete that part of `features/old/`.
- **Store keys stay the same** (`auth`, `feed`, `post` …). A new slice replaces the old one under the same key. If old code still reads that key, the new slice keeps those fields until the old reader is deleted, and a test covers them.
- **`theme/` vs `components/`:**
  - `theme/variants/` holds **style configuration only**: plain objects telling Chakra how a `Button`, `Input` or `Tabs` looks. No JSX.
  - `components/` holds **React components** (`.tsx`) that render UI, such as `Logo` or `UserAvatar`.
- **Tests sit next to the file they test** (`Foo.tsx` + `Foo.test.tsx`).

### TypeScript
- Every new file is `.ts`/`.tsx`, written from scratch. Old `.js`/`.jsx` under `features/old/` is never converted, only deleted. `strict` is already on in `tsconfig.json`.
- No `any`. If one is unavoidable, it gets a comment explaining why.
- Shared domain types (`User`, `Post`, `Comment`, `Notification`) live in `src/types/`.
- Typed Redux hooks `useAppDispatch` / `useAppSelector` come from `app/hooks.ts`. New code never uses plain `useSelector`.
- Once Phase 16 is done and no `.js`/`.jsx` files remain, set `"allowJs": false`.

### Component logic (hooks)
> **Status: agreed 2026-12-05.**

Business logic lives in custom hooks; components render JSX.

- **One hook = one logical responsibility**, not one function. Group logic that changes together (for example, a toggle together with its rollback and its error toast). Don't create a hook per state variable or per handler.
- **Analyse first:** list the component's responsibilities, what depends on what, and which state is shared, before moving anything.
- **Dependencies are explicit:** if one hook needs another's data, pass it in as an argument. Never duplicate state across hooks, and prefer derived values over extra state.
- **Orchestrator hook (`use<Component>Logic`) only when a component composes two or more hooks** that depend on each other. It wires them together and returns only what the JSX needs. A component with one responsibility calls that hook directly: a pass-through wrapper adds a file and nothing else.
- **The component keeps** UI-only conditionals (which state to render) and layout. Business rules, such as "is this post liked", "is the feed empty" or the optimistic update and rollback, go into the hook.
- **Pure helpers stay plain functions** (for example `formatPostTime`), not hooks.
- **Not every component needs a hook.** Presentational components (`FeedTabs`, `EmptyFeed`) stay as they are.
- **No gratuitous `useEffect`, `useMemo` or `useCallback`:** add one only for a real reason (syncing with something outside React, a measured cost, a stable identity that a dependency array needs).
- **Location:** a feature's hooks go in `features/<feature>/hooks/use<Thing>.ts`. A hook that a second feature needs moves to `lib/` (the same rule as components).
- **Tests:** hooks are tested through the component that uses them (React Testing Library, by role and text). A hook gets its own test only when it is reused, or holds logic that is hard to reach through the UI.
- **Refactoring keeps behaviour:** no changes to logic, API calls or UI, and the existing tests pass unchanged.

### Styling
> **Status: agreed 2026-12-05.**

- Style with Chakra style props and theme tokens first.
- If a component needs its own CSS file, it is a **CSS Module** next to it: `Foo.tsx` + `Foo.module.css`, imported as `import styles from './Foo.module.css'`.
- **`src/App.css` is the only plain `.css` file** (global resets and body font). `index.css` was merged into it in Phase 4.
- Enforced by ESLint (`no-restricted-imports` blocks `*.css` except `*.module.css` and `App.css` in `.ts`/`.tsx`).
- The old plain CSS under `features/old/` (`tweet.css`, `auth.css`, `input.css`) is deleted with its screens (Phases 5 and 16), not converted.

### Tests
- **Approach: TDD.** Each phase starts with a list of test scenarios. Once it is approved, the tests are written first and must fail before any code is built.
- **Tooling:** Jest 26 + **React Testing Library**, both already included through `react-scripts`. Query by role, label or text, the way a user finds things. Use `data-testid` only as a last resort.
- **No new test framework:** no MSW, Cypress or Playwright. API calls are mocked with `jest.mock` on `lib/http.ts`.
- `test/renderWithProviders.tsx` wraps components in Chakra + Redux store + Router.
- **What each phase must test:**
  - Every Redux slice: reducers, plus thunks with a mocked API (pending, fulfilled and rejected).
  - Every pure helper (formatters, validation).
  - Every component with behaviour: clicks, conditional rendering, form validation, empty, loading and error states.
  - Purely presentational components need no test. No snapshot tests.
- The gate is the test run in the "Verify" step above. It must pass, and no test may be skipped.

### Old → new migration map

| Old code (after the Phase 1 move to `src/features/old/`) | Replaced by | Deleted in phase |
|---|---|---|
| `theme.js`, `App.test.js` (fails today), `logo.svg` (unused), `serviceWorker.js` (only calls unregister) | `theme/`, the new tests | 1 |
| `app/store.js`, `index.js` | `app/store.ts`, `app/hooks.ts`, `index.tsx` | 1 |
| `App.js`, `old/view/`, `old/navigation/`, `old/header/`, `old/private/`, `old/theme-context/` | `app/App.tsx`, `app/routes.tsx`, `layouts/AppShell/`, `lib/useBreakpoint.ts` | 2 |
| `old/feed/` | `features/feed/` | 3 |
| `old/utils/post/`, `old/utils/buttons/`, `old/utils/servercalls/` (last users: `old/posts/`, `old/profile/`) | `features/post/` | 6 |
| `old/utils/UserAvatar.jsx` (last user: `old/user/`) | `components/UserAvatar/` | 8 |
| `old/posts/` | `features/post/` | 4 |
| `old/tweet/` | `features/compose/` | 5 |
| `old/profile/` | `features/profile/` | 6 |
| `old/notification/` | `features/notifications/` | 7 |
| `old/user/` (incl. followers/following), `old/utils/` (rest), old barrels, `*.css` | `features/users/`, `components/ErrorMessage/` | 8 |
| `old/auth/`, `components/InputField.tsx` | `features/auth/`, `layouts/AuthLayout/` | 16 |

---

## Part A — UI for features we already have

Rule for Part A: **no backend changes.** If a mockup element needs the server, hide it. Do not render it disabled and do not fake its data.

### Phase 1 — Foundation
Branch: `feature/redesign-01-foundation`
- **TypeScript and test setup:**
  - Install `@types/jest@26` and upgrade `@testing-library/jest-dom` to v5 and `@testing-library/react` to v12 (the last line for React 17; it ships its own types).
  - Add `"jest"` to the `tsconfig` `types`.
  - Create `test/renderWithProviders.tsx`.
  - In `setupTests.ts`: a `matchMedia` polyfill (width queries only), a jsdom `getComputedStyle` workaround, and clearing `localStorage` after each test.
- **Chakra 1.6.3 → 1.8.9** (same major): needed for semantic tokens, i.e. light/dark colour pairs.
- **Park the old code:** `git mv` every old folder into `features/old/` and fix only the import paths that break. No other edits to old code.
- **Skeleton:** `index.tsx`, `app/store.ts` (still registers the old slices), `app/hooks.ts`, `lib/http.ts`. `types/` is created when the first shared type is needed.
- **Theme:**
  - `theme/foundations.ts`: brand palette (`#1D8CF0`), semantic colour tokens with **light and dark** values, radii, shadows, fonts.
  - `theme/variants.ts`: **named** variants only, `Button` `primary`/`secondary` (pill) and `Input` `soft`. Chakra's defaults are untouched so the old screens keep their look. Tabs need no variant: `variant="line" colorScheme="brand"`.
  - Default colour mode is light. Delete the old `theme.js`.
- **Shared components:** `components/Logo` (D5) and `components/UserAvatar`.
- **Delete:** `App.test.js`, `logo.svg`, `serviceWorker.js`.
- **Not in this phase:**
  - Old screens keep their own colours, because they get deleted anyway.
  - `ScreenHeader` moves to Phase 4, its first real use.
  - The verified badge moves to Phase 11.
- **Exit:** the app looks and behaves exactly as before, and every scenario below passes.

#### Phase 1 test scenarios — ✅ approved 2026-12-05, all passing

**T1 · Test helper `renderWithProviders`**
1. Renders its children inside Chakra, Redux and Router without errors.
2. With a `preloadedState`, a component reading `state.auth` sees that value.
3. With an initial `route`, a component on that route renders.

**T2 · App smoke test** (safety net for the `features/old/` move)
1. Logged out, `/login` shows "Welcome Back" and a "Continue with username/email" link.
2. Logged out, visiting `/` sends the user to `/login`.

**T3 · Store and typed hooks**
1. The store exposes the same keys as today: `auth`, `feed`, `tweet`, `notification`, `followers`, `following`, `profile`, `user`, `post`.
2. `useAppSelector` returns a value from the store.
3. `useAppDispatch` dispatches an action, and the state changes.

**T4 · Theme**
1. Every semantic colour token has both a light and a dark value. The test loops over all tokens, so a new token without a dark value fails it.
2. The initial colour mode is `light`, and the system preference is not followed.

**T5 · `lib/http`**
1. The axios instance's `baseURL` is `REACT_APP_SERVER_URL`.
2. `authHeader('abc')` returns `{ Authorization: 'Bearer abc' }`.
3. `authHeader` with an empty or missing token returns `{}`. Old code sends `Bearer undefined` in this case.
4. `toApiError` on a server error response returns `{ status, message }` using the server's message.
5. `toApiError` on a network error (no response) returns `status: 0` and "Network error. Check your connection."
6. `toApiError` never copies request headers into its result, so the token cannot leak into the UI or logs.

**T6 · `Logo`**
1. Shows the wordmark "CricoTweet".
2. The icon is decorative (`aria-hidden`), so screen readers announce "CricoTweet" only once.

**T7 · `UserAvatar`**
1. With `src`, it shows an image whose alt text is the user's name.
2. Without `src`, it shows the initials: "Ankit Singhania" → "AS".
3. If the image fails to load, it falls back to the initials.
4. With no name and no `src`, it shows a generic avatar with the accessible label "User avatar".

**Not covered by tests, checked manually:** the visual look in light and dark mode. `tsc` and `npm run build` are gates, not tests.

**Deliberately not tested:** that theme constants equal themselves (for example "`brand.500` is `#1D8CF0`"). A test like that only repeats the config and catches nothing.

### Phase 2 — App shell and navigation
Branch: `feature/redesign-02-app-shell`
- **Mobile:**
  - Fixed bottom bar: Home · Search · ➕ · Profile. Chats is added in Phase 14 (D1).
  - The bar replaces the slide-in `Navigation`, `SearchFloatingButton` and `ComposeFloatingButton`.
  - Top header: logo · 🔔 notifications (with unread dot) · avatar.
- **Desktop:**
  - Left sidebar: logo, Home, Notifications (count badge), Bookmarks, Profile, More, and a "Create Post" button. Messages is added in Phase 14.
  - Top search bar.
- Move Logout and the dark-mode toggle into the profile ⚙ settings menu.
- **Delete:** `features/old/view/`, `navigation/`, `header/`, `private/`, `theme-context/`. The old login screens stay in `features/old/auth/` and are routed from the new `app/routes.tsx` until Phase 16.
- **Exit:** every existing route is reachable on mobile and desktop.

#### Phase 2 open questions (*decided 2026-12-05: all proposals approved*)
- **Q1 · `theme-context/` cannot be deleted in this phase.** 20 old files that survive Phase 2 still call `useTheme()` (feed, posts, tweet, utils, user, and `auth/AuthLayout`). Proposal: keep it, and delete it in the phase that removes its last consumer (Phase 16, because of `AuthLayout`). The new shell does not use it. The shell switches layouts at Chakra's `md` breakpoint (768px), not the old 500px.
- **Q2 · Unread dot and count badge need backend support.** Notifications carry no read or unread state, and the server source isn't in the repo. Options: (a) defer the badge until the backend exposes unread state, and ship the bell without it now; (b) client-side "last seen" timestamp in `localStorage`, compared with each notification's `createdAt`, if the server sends that field (unverified); (c) count all notifications, which is misleading. Proposal: (a).
- **Q3 · The "More" sidebar item has no defined content.** Proposal: drop it, because the ⚙ settings menu already holds Logout and dark mode. This follows D1's "no dead tabs" rule.
- **Q4 · Where the ⚙ menu lives before Phase 6.** The profile page is rebuilt in Phase 6. Proposal: for now, a ⚙ menu in the shell (mobile header, bottom of the desktop sidebar) holding Dark mode and Log out. Phase 6 moves it onto the profile page.
- **Q5 · The old desktop right sidebar (search results and who-to-follow) goes away with `view/`.** Proposal: the desktop top search bar reuses the old `user/SearchBox` and, on input, navigates to `/search`, which already renders results. Who-to-follow returns in Phase 8 (Find Friends). `/discoverpeople` stays reachable from the Search page.

#### Phase 2 test scenarios (*approved 2026-12-05*)
New guard: `RequireAuth`, which wraps an `element`. It replaces `PrivateRoute`, which relies on beta-only `<Routes>` child handling. Viewport is set through `window.innerWidth` (mobile 375px, desktop 1280px), which the Phase 1 `matchMedia` polyfill already honours.

**T8 · Routes and auth guard (`app/routes.tsx`, `RequireAuth`)**
1. Logged out (no token in the store or `localStorage`): visiting `/`, `/search` or `/ankit` lands on `/login`.
2. A token in the store renders the private page inside the shell.
3. A token in `localStorage` with auth `status: 'error'` (verification failed) lands on `/login`.
4. `/login`, `/signin` and `/signup` render without the shell: no nav, header or sidebar.
5. Every existing private path renders its page. Old pages are stubbed so that no network calls are made. Paths: `/`, `/search`, `/discoverpeople`, `/compose/tweet`, `/:username`, `/:username/status/:id`, `/:userId/notifications`, `/:username/followers`, `/:username/following`, `/:username/bookmarks`.

**T9 · Mobile shell (375px)**
1. The bottom nav has exactly four links, named Home, Search, Create post and Profile. It has no Chats link.
2. Their hrefs are `/`, `/search`, `/compose/tweet` and `/<username>`.
3. The link for the current route has `aria-current="page"`.
4. The top header shows the logo, a Notifications link to `/<userId>/notifications` (icon-only, with an `aria-label`), and the user's avatar.
5. No desktop sidebar is rendered.

**T10 · Desktop shell (1280px)**
1. The sidebar has the links Home, Notifications, Bookmarks (`/<username>/bookmarks`) and Profile, plus a Create Post link to `/compose/tweet`.
2. The top search bar is present, and typing in it navigates to `/search` with the text in `state.user.searchedText`.
3. No mobile bottom nav is rendered.

**T11 · ⚙ settings menu**
1. The menu button is labelled "Settings". Opening it shows "Dark mode" and "Log out".
2. "Dark mode" toggles the colour mode, so the menu item afterwards reads "Light mode".
3. "Log out" clears `auth.token` and lands on `/login`.

**Not covered by tests, checked manually:** bar layout and 44px tap targets, sticky behaviour on scroll, and the look in light and dark mode.

### Phase 3 — Feed and post card
Branch: `feature/redesign-03-feed`
- Header: an inline "What's on your mind?" composer row that opens the compose screen.
- Feed tabs: show **For You** only. The other tabs are added in Part B.
- Post card restyle: rounded image, action row (comment · like · share), and a ⋯ menu holding Bookmark (Q4).
- Share through `navigator.share` with a copy-link fallback.
- **Delete:** `features/old/feed/` only (Q1).
- **Exit:** feed, like and bookmark behave exactly as before.

#### Phase 3 open questions (*decided 2026-12-05*)
- **Q1 · Most of the planned deletions can't happen in this phase.** `utils/post/`, `utils/buttons/`, `utils/servercalls/` and `utils/UserAvatar.jsx` are still used by old screens that outlive Phase 3:
  - `old/posts/`: `PostFooter`, `PostDescription`, `PostFullDate`, `Post isComment` and `likeComment` (Phase 4).
  - `old/profile/`: `Post` in `UserPosts` and `BookmarkPosts` (Phase 6).
  - `old/user/`: `UserAvatar.jsx` (Phase 8).

  **Decided:** delete only `features/old/feed/` (and its `feed.css` import) now. Delete each old util together with its last consumer: `utils/post/`, `utils/buttons/` and `utils/servercalls/` in Phase 6, `utils/UserAvatar.jsx` in Phase 8. The migration map gets updated to match.
- **Q2 · The new `feed` slice keeps the old actions and shape.** Old code still dispatches `addNewFeed` (`old/tweet`, until Phase 5), `updateCommentCountInFeeds` (`old/posts`, Phase 4) and `updatePostUserDetails` (`old/profile`, Phase 6). `PostPage` reads `state.feed.feeds` when the router state is `{ page: 'feeds' }`. The new feed page itself uses none of them, but if the slice dropped them, posting, commenting or editing a profile from an old screen would leave the feed stale. **Decided:** `features/feed/feedSlice.ts` keeps all three reducers and the `feeds` field, with tests, and the old imports get repointed. The card links to post detail with `state={{ page: 'feeds' }}`.
- **Q3 · Like and bookmark keep the cross-slice sync.** Today a like also updates `profile.posts` (`userLikedProfilePost`). A bookmark updates `auth.user.bookmarks` (`userBookmarkedPost`) and resets `profile.bookMarkStatus` so the bookmarks list refetches (`updateBookmarkStatus`). **Decided:** the new card dispatches these same old actions. Each one is removed when its slice is rewritten.
- **Q4 · Bookmark goes in the ⋯ menu.** The mockup's feed card has no bookmark icon. Its action row is comment · retweet · like · share, with a ⋯ in the top right. **Decided:** action row **comment · like · share**, and the ⋯ menu (labelled "More options") holds **Bookmark** / **Remove bookmark**, which uses the existing API. Card items that need the backend are planned for Part B: retweet (Phase 11), edit/delete/report in ⋯ (Phase 11), the verified badge (Phase 11) and hashtag links (Phase 13).
- **Q5 · Retweet count is hidden.** `/feeds` sends no retweet data: the old `Retweets` component is never rendered, and nothing passes it a count. Under the Part A rule it stays hidden until Phase 11. **Decided.**
- **Q6 · Like and bookmark failures are reverted.** Today the toggle is optimistic and errors are swallowed, so the UI can drift away from the server. **Decided:** keep the optimistic toggle, and on failure undo it and show a toast.
- **Q7 · Post time without `moment` in new code.** A small `formatPostTime(createdAt, now)` helper produces today's output ("just now", "5min", "3h", "Dec 3"), and adds the year for posts from an earlier year ("Dec 3, 2025"); today the year is dropped. `moment` stays installed until the old code that uses it is deleted. **Decided:** use native `Intl.DateTimeFormat`, not `date-fns`. date-fns is better than moment, but it isn't installed, and adding a dependency means an approved-software check for about 15 lines of date maths.

#### Phase 3 test scenarios (*approved 2026-12-05*)
HTTP is mocked with `jest.mock('lib/http')`. Time is fixed with a `now` argument, not fake timers.

**T12 · Feed slice (`features/feed/feedSlice.ts`)**
1. `fetchFeed` calls `GET /feeds` with the auth header. Pending → `loading`. Fulfilled with `success: true` → `success` with `feeds` set. Fulfilled with `success: false` → `error`. Rejected → `error`, with the message from `toApiError`.
2. Old reducers kept: `addNewFeed` prepends and skips a duplicate id. `updateCommentCountInFeeds` increments that post's count. `updatePostUserDetails` rewrites the name fields on that user's posts only.
3. `togglePostLike` adds the user id to the post's `likes`, and a second call removes it.

**T13 · `formatPostTime`**
1. Under 60 seconds → "just now". 5 minutes → "5min". 3 hours → "3h".
2. Two days ago, same year → "Dec 3". Last year → "Dec 3, 2025".

**T14 · Feed page (`/`)**
1. While loading, a loading indicator is shown.
2. On error, the message and a "Try again" button are shown, and clicking the button fetches again.
3. An empty feed shows the empty-state text with a link to `/discoverpeople`.
4. Each post renders as one `article`, in server order.
5. If the feed is already loaded (status `success`), no new request is made.
6. The "What's on your mind?" row links to `/compose/tweet`.
7. One "For You" tab is shown, and it is selected.

**T15 · `PostCard`**
1. Shows the author's full name, @handle, relative time and text. Avatar and name link to `/<username>`.
2. An attachment renders an image with alt text (`original_filename`, or "Post image"). With no attachment, there is no image.
3. The post text links to `/<username>/status/<id>`, and the router state `page` is `'feeds'`.
4. The action row has no retweet. The comment link is labelled with its count ("3 comments") and goes to the post detail.
5. The Like button has `aria-pressed` true when the user's id is in `likes`. A click flips `aria-pressed` and the count immediately, calls `POST /liked/post/<id>`, and updates the same post in `profile.posts`.
6. If the like request fails, the like is undone and a toast says "Couldn't like this post".
7. The ⋯ "More options" menu shows "Bookmark", or "Remove bookmark" when the id is in `auth.user.bookmarks`. Clicking it toggles that, calls `POST /bookmarks/post/<id>` and sets `profile.bookMarkStatus` to `idle`. If the request fails, it is undone and a toast is shown.
8. Share with `navigator.share` available: it is called with the post's absolute URL. Without it, the URL goes to `navigator.clipboard.writeText` and a toast says "Link copied". A cancelled share (`AbortError`) shows no error.

**Updated:** in `App.test.tsx`, the `/` route mock points to the new `Feed`.

**Not covered by tests, checked manually:** card spacing and rounded image, 44px tap targets, and the look in light and dark mode.

**Deliberately not tested:** that the retweet count is absent (Q5). That only asserts a non-feature.

### Phase 4 — Post detail and comments
Branch: `feature/redesign-04-post-detail`
- "Comments" screen header, comment rows with like count, and a sticky bottom "Add a comment…" input with a round send button.
- "You liked this post" confirmation chip.
- Build `components/ScreenHeader` (back · title · action), moved here from Phase 1.
- **Delete:** `features/old/posts/`.
- **Exit:** opening a post, liking it and its comments, bookmarking and commenting behave as before.

Mockup reference: Collage screens 8 (Comments) and 9 (Like). Page = screen 9's post on top, screen 8's comment list below it, one route (`/:username/status/:id`).

#### Phase 4 open questions (*awaiting approval*)
- **Q1 · Full-screen on mobile.** Screens 8 and 9 have no logo header and no bottom nav. The sticky comment input would otherwise sit on top of the bottom nav. **Proposal:** `MobileLayout` hides `MobileHeader` and `BottomNav` for paths in a `FULL_SCREEN_PATHS` list (`/:username/status/:id` now; Phase 5 adds `/compose/tweet`). The desktop sidebar stays.
- **Q2 · Where the post comes from.** Old `PostPage` uses router state `page: 'feeds'` to pick the feed or the profile list, then falls back to `GET /posts/:id`. **Proposal:** look the id up in `feed.feeds`, then `profile.posts`, then fetch. No router state needed, so `PostCard`'s `FROM_FEED` state is dropped (T15.3 updated).
- **Q3 · "You liked this post" chip** is shown for as long as the post is liked by you, not as a timed toast. It sits under the action row, with `role="status"` so screen readers hear it appear.
- **Q4 · Comment rows: like only.** Screen 8 also shows a reply icon per comment. Nested replies need the backend: hidden until Phase 11 (Part A rule). No ⋯ on comments (edit/delete is Phase 11).
- **Q5 · A failed comment keeps your text.** Old `Reply` clears the box and bumps the comment counts *before* the request, and never reports a failure. **Proposal:** clear the box and bump counts (feed, profile, this page) only on success. On failure, keep the text and show a toast.
- **Q6 · Full date stays.** Old detail shows the full date and time ("Dec 3, 2026, 4:30 PM"). Screen 9 shows only "2h". **Proposal:** relative time in the author line (like the card), plus the full date under the text, using `toLocaleString`. No `moment`.
- **Q7 · Header ⋯ holds the bookmark menu.** Screen 9's header has a ⋯. It reuses `PostMenu` (Bookmark / Remove bookmark), so the post body shows no second ⋯.
- **Q8 · Old code still pointing at `old/posts`.** `old/utils/buttons` imports `userLikedComment` from the old post slice. After this phase nothing passes `isComment`, so that path is dead, but the import must still resolve. **Proposal:** repoint it to the new `features/post/postSlice.ts` (same payload shape). The folder goes in Phase 6.

#### Phase 4 test scenarios (*awaiting approval*)
HTTP mocked with `jest.mock('lib/http')`, as in Phase 3.

**T16 · Post slice (`features/post/postSlice.ts`, store key `post`)**
1. `fetchPost` calls `GET /posts/<id>` with the auth header. Pending → `loading`. `success: true` → `success`, `post` set. `success: false` → `error`. Rejected → `error`, message from `toApiError`.
2. `fetchComments` calls `GET /comment/<postId>`. Fulfilled → `comments` replaced. Rejected → comments status `error`.
3. `addComment` calls `POST /comment/<postId>` with `{ description }`. Fulfilled → the new comment is prepended, and the loaded `post`'s count goes up by 1 if it is that post. Rejected → comments unchanged.
4. `toggleCommentLike` adds the user id to that comment's `likes`; a second call removes it. `togglePostLike` does the same for the loaded `post`.

**T17 · `ScreenHeader` (`components/ScreenHeader`)**
1. Shows the title as a heading and a "Back" button. Clicking Back returns to the previous page.
2. Renders the `action` passed to it.

**T18 · Post detail page (`/:username/status/:id`)**
1. A post already in `feed.feeds` (or `profile.posts`) shows at once, with no `GET /posts` request.
2. A post not in the store is fetched: a loading indicator, then the post. On error, the message and "Try again", which fetches again.
3. Shows the author's name and @handle (linking to `/<username>`), the text (not a link), the image with alt text, and a `<time>` with the full date.
4. The header shows "Comments", Back, and a "More options" menu with "Bookmark".
5. Liking from this page flips `aria-pressed` and the count (shared `usePostLike`). "You liked this post" shows while liked and goes away when unliked.
6. Comments are fetched on open and render one `article` each, in server order, with name, @handle, time, text and like count. No comments → "No comments yet". Error → message and "Try again".
7. A comment's Like button: `aria-pressed`, the count flips at once, `POST /liked/comment/<id>`. On failure it is undone and a toast says "Couldn't like this comment".
8. "Add a comment" + "Send": Send is disabled while the text is empty or only spaces. Send (or Enter) calls `POST /comment/<id>` with the trimmed text. On success the comment appears first, the box clears, and the post's count goes up in the feed. On failure the text stays and a toast says "Couldn't post your comment".

**T9 · Mobile shell, added:**
6. On `/<username>/status/<id>` there is no bottom nav and no logo header.

**Updated:** `App.test.tsx` mocks the new page instead of `old/posts/PostPage`. T15.3 checks the link only, without router state (Q2).

**Not covered by tests, checked manually:** sticky input above the keyboard on mobile, 44px tap targets, chip and comment row spacing, light and dark mode, Back from a deep link (no history) going to `/`.

### Phase 5 — Create post
Branch: `feature/redesign-05-create-post`
- Full-screen layout on mobile (Cancel · Create Post · Post) and the desktop card layout.
- Text area with `0/280` counter, one image preview with ✕, and the emoji picker.
- Action row: **Image only.** Video, Poll, Tag, Location and the visibility selector stay hidden until Phase 12.
- **Delete:** `features/old/tweet/`.
- **Exit:** posting text and an image works.

### Phase 6 — Profile and Edit Profile
Branch: `feature/redesign-06-profile`
- Profile layout:
  - Banner area with a gradient placeholder until cover upload exists.
  - Overlapping avatar, an Edit Profile or Follow pill, and ⚙.
  - Bio, "Joined" date (if `createdAt` is returned) and counts.
- Chakra `Tabs`: **Posts · Bookmarks** (own profile only) (D2). Bookmarks now live here (D1). `/:username/bookmarks` redirects to the profile with the Bookmarks tab selected.
- Other users' profiles use the same layout with Follow.
- **Edit Profile full page** at `/settings/profile` (D3):
  - The existing fields (name, bio) with a `/160` counter, and Save Changes.
  - Delete `EditProfileModal`.
- **Delete:** `features/old/profile/`.
- **Exit:** profile viewing, follow and edit work. No modal remains.

### Phase 7 — Notifications
Branch: `feature/redesign-07-notifications`
- Opened from the 🔔 in the header (mobile) and the sidebar (desktop).
- Filter tabs All / Likes / Comments / Follows. Filtering happens on the client.
- Row designs per type: post thumbnail for likes, quoted comment bubble, and a "Follow back" pill that reuses `FollowButton`.
- **Delete:** `features/old/notification/`.

### Phase 8 — Find Friends and Search
Branch: `feature/redesign-08-search-friends`
- Find Friends: list with Follow pills and a subtitle.
- Search: pill input with a clear ✕. Users only; the Posts tab is added in Phase 13.
- Desktop right rail: "Suggested for you" restyled, with "See all".
- **Delete:** `features/old/user/`, the rest of `features/old/utils/`, the old barrels and CSS.
- **Exit:** the only thing left in `features/old/` is `auth/`.

---

### Phase 9 — Background image
Branch: `feature/redesign-09-background`
- Apply the background artwork once it is shared. Use the same approach as `AuthLayout.jsx`: responsive positioning and a gradient fill for tall screens.
- Provide a dark-mode variant or overlay (D4).
- Check text contrast against WCAG AA on top of the artwork.
- Self-host the images in `public/` and compress them (WebP/AVIF).
- Runs after phases 1–8 are all ✅ Done, and needs the artwork to be shared first.

### Phase 10 — Performance: dynamic imports
Branch: `feature/redesign-10-performance`
- **Measure first (baseline):**
  - Gzipped bundle sizes, as printed by `npm run build`.
  - Lighthouse (built into Chrome DevTools) on a production build, mobile preset: Performance score, LCP, TBT and JS transferred on `/login` and `/`.
  - Record the numbers in this section.
- **Then split:**
  - Route-level `React.lazy` + `Suspense`, with `Loader` as the fallback.
  - Lazy-load heavy, rarely used parts such as `emoji-picker-react`.
- **Measure again** with the same method and record the before/after table. Keep a split only where it measurably helps.
- **Tests:** each lazy route still renders its page; the fallback shows while the chunk loads.
- No new dependencies. The build output plus Lighthouse are enough.

---

## Part B — New features (backend needed)

Before each phase: agree an API contract with the server owner and confirm the server work is scheduled.

### Phase 11 — Social graph extensions
Branch: `feature/redesign-11-social-graph`
- Retweet / repost action, and the retweet count on the post card.
- Post ⋯ menu: edit, delete and report post (Phase 3 ships Bookmark only).
- Profile **Replies** and **Likes** tabs (completes D2).
- Feed **Following** tab.
- Mention notifications.
- Verified badge.
- Profile location and website. **Validate the website as `https://` only and render it with `rel="noopener noreferrer"`.** Otherwise it is a `javascript:` URL / XSS risk.
- Avatar and cover upload. Reuse the Cloudinary flow. Validate file type and size.

### Phase 12 — Rich composer
Branch: `feature/redesign-12-rich-composer`
- Multiple images, video, polls, tag people, location, visibility selector.
- File type and size limits ("Up to 10MB each") are enforced on the **server**. Do not trust the client.

### Phase 13 — Hashtags and Trending
Branch: `feature/redesign-13-hashtags-trending`
- Hashtag parsing and links, a `/hashtag/:tag` page, the Trending Topics widget, the feed **Trending** tab and the search **Posts** tab.

### Phase 14 — Messages (architecture decision needed first)
Branch: `feature/redesign-14-messages`
- Options to present for approval: (a) polling REST (simplest, worst UX), (b) WebSocket/Socket.IO on the existing server, (c) a managed realtime service (vendor approval needed).
- Must cover: an authorisation check on every conversation read, attachment validation, rate limiting, block/mute.
- UI:
  - Conversation list: unread badge, muted icon, search.
  - Thread: bubbles, read ticks, image messages, online status, composer.
- Add **Chats** to the mobile bottom bar and **Messages** to the desktop sidebar (D1).

### Phase 15 — Match Center (architecture decision needed first)
Branch: `feature/redesign-15-match-center`
- Choose a cricket data provider. This needs **IT/Security review and vendor approval**.
- Keep the API key on the server only. Never put it in `REACT_APP_*`: those values are bundled into the client and visible to anyone.
- Proxy and cache provider responses on the server to control cost and rate limits.
- UI: score header, target chip, tabs Scorecard / Commentary / Playing XI / Stats, the desktop "Live Match" widget and the feed **Matches** tab.

---

## Final

### Phase 16 — Auth screens to TypeScript
Branch: `feature/redesign-16-auth-typescript`
- Rebuild `/login`, `/signin` and `/signup` from scratch in TypeScript in `features/auth/` and `layouts/AuthLayout/`.
  - Keep the current design (it was just redesigned in PR #3) and use the shared `Logo`.
  - Reuse the existing auth API calls.
- Rewrite `authSlice` in TS, including token verification, sign-in and sign-up with username **or** email.
- **Delete:** `features/old/` entirely, plus `components/InputField.tsx` if nothing else uses it.
- **Exit:** no `.js`/`.jsx` left in `src/`, and `"allowJs": false` is set.

---

## Cross-cutting rules (every phase)
- Keep existing routes and Redux store keys working while old code still uses them.
- Accessibility: icon-only buttons need `aria-label`, and tap targets must be at least 44px.
- No secrets in the client. Confirm the Cloudinary upload preset is **unsigned with restricted formats and size**.
- Mockup photos are for local development only (D6). Never commit them.
- Known security issue in the old auth code, to be fixed in Phase 16: the JWT is kept in `localStorage`, where any injected script can read it. Present options (an httpOnly cookie needs server work) and get approval.
- Housekeeping, kept out of these phases: `react-router-dom@6.0.0-beta.0` is a pre-release, and `react-scripts@4` needs the OpenSSL legacy workaround on Node 22.
