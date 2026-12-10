# CricoTweet UI Redesign — Phased Plan

Source mockups: `CricoTweet Cricket Social App UI Mockup.png`, `CricoTweet Cricket Social App Showcase.png`, `CricoTweet Cricket App UI Collage.png`.
Background: plain white (`#FFFFFF` page, very light blue-grey cards/inputs) until Phase 9 (background image).

> **Server code:** it lives on the **`backend`** branch (`server/`, Express + Mongoose), not on `main`. Part B's backend phases work there. ⚠️ That branch has `server/.env` committed; see Phase B0.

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
| 4 | Post detail and comments | `feature/redesign-04-post-detail` | ✅ Done | #7 | 2026-12-05 |
| 5 | Create post | `feature/redesign-05-create-post` | ✅ Done | #8 | 2026-12-05 |
| 6 | Profile and Edit Profile | `feature/redesign-06-profile` | ✅ Done | #9 | 2026-12-06 |
| 7 | Notifications | `feature/redesign-07-notifications` | ✅ Done | #10, #11 | 2026-12-06 |
| 8 | Find Friends and Search | `feature/redesign-08-search-friends` | ✅ Done | #12 | 2026-12-08 |
| 9 | Background image *(reduced to the sidebar colour, CR2)* | `feature/redesign-09-background` | ✅ Done | #13 | 2026-12-10 |
| 10 | Performance: dynamic imports | `feature/redesign-10-performance` | 🟦 In progress | | |
| **Part B — New features (backend needed)** |||||
| B0 | Backend: secrets cleanup (gate for all backend work) | `fix/backend-00-secrets` | ⬜ Not started | | |
| B11 | Backend: social graph extensions | `feature/backend-11-social-graph` | ⬜ Not started | | |
| 11 | Social graph extensions | `feature/redesign-11-social-graph` | ⬜ Not started | | |
| B12 | Backend: rich composer | `feature/backend-12-rich-composer` | ⬜ Not started | | |
| 12 | Rich composer | `feature/redesign-12-rich-composer` | ⬜ Not started | | |
| B13 | Backend: hashtags and trending | `feature/backend-13-hashtags-trending` | ⬜ Not started | | |
| 13 | Hashtags and Trending | `feature/redesign-13-hashtags-trending` | ⬜ Not started | | |
| B14 | Backend: Messages | `feature/backend-14-messages` | ⬜ Not started | | |
| 14 | Messages | `feature/redesign-14-messages` | ⬜ Not started | | |
| B15 | Backend: Match Center | `feature/backend-15-match-center` | ⬜ Not started | | |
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
| D3 | Edit profile | ~~Full page at `/settings/profile`~~ → **A dialog over your profile at every width** (changed 2026-12-06, Phase 6 CR1). Save is in the dialog header on mobile. |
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
| Character counter `0/500` | 🟡 | Client in Phase 5. The server does **not** enforce it; B12 adds that. | 5, B12 |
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
- **No new test framework:** no MSW, Cypress or Playwright.
- **Mock only third-party code** (decided 2026-12-05, from Phase 5 on): spy on axios (`jest.spyOn(http, 'post')` for our server, so `lib/http`'s own code stays real; `jest.spyOn(axios, 'post')` for Cloudinary), or mock a library jsdom can't run (`emoji-picker-react`). Never mock our own components, hooks or modules, so tests exercise the real code. Older tests that still use `jest.mock('lib/http')` or stub pages in `App.test.tsx` predate this rule.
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
| `old/utils/post/`, `old/utils/buttons/`, `old/utils/servercalls/`, `old/utils/FollowersAndFollowing.js` (last users: `old/posts/`, `old/profile/`) | `features/post/`, `features/profile/` (✅ deleted in Phase 6) | 6 |
| `old/utils/UserAvatar.jsx` (last user: `old/user/`) | `components/UserAvatar/` | 8 |
| `old/posts/` | `features/post/` (✅ deleted in Phase 4) | 4 |
| `old/tweet/` (the `tweet` store key becomes `compose`) | `features/compose/` | 5 |
| `old/profile/` | `features/profile/` (✅ deleted in Phase 6) | 6 |
| `old/notification/` | `features/notifications/` | 7 |
| `old/user/` (incl. followers/following), `old/utils/` (rest), old barrels, `*.css` | `features/users/`, `components/ErrorMessage/` (created in Phase 4 from `FeedError`) | 8 |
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
- ~~"You liked this post" confirmation chip~~: dropped (Q3).
- Build `components/ScreenHeader` (back · title · action), moved here from Phase 1.
- **Delete:** `features/old/posts/`.
- **Exit:** opening a post, liking it and its comments, bookmarking and commenting behave as before.

Mockup reference: Collage screens 8 (Comments) and 9 (Like). The page is screen 9's post on top and screen 8's comment list below it, on one route (`/:username/status/:id`).

Also in this phase (requested 2026-12-05): **no stuck focus or press state after a click or tap.** Done in the theme, so it applies everywhere:
- A global `*:focus:not(:focus-visible)` rule removes the focus ring after a mouse click or tap. Keyboard users still get it (accessibility).
- Button variant `plain` (⋯, back, bell, ⚙, comment link): no grey on press, and the hover tint only on devices that really hover (on touch screens `:hover` sticks after a tap).
- Button variant `press` (like, share, send): the same, plus a small scale-down while pressed. It is used only for instant in-place actions. Not for menu buttons, because they keep `[data-active]` while their menu is open, so the effect would stay stuck. Not for links that navigate away.
- Menu items (Bookmark / Remove bookmark, Dark mode, Log out): no background on hover, focus or press, and no scale. Keyboard focus shows an inset ring instead.
- Menus: the list has no padding. Each item has equal padding on all sides, and items are split by a divider.
- The browser's own blue tap flash (`-webkit-tap-highlight-color`) is turned off globally.

#### Phase 4 decisions
- **Q1 · Full-screen on mobile.** ✅ *Approved.* On mobile, `MobileLayout` hides the logo header and the bottom nav for paths in a `FULL_SCREEN_PATHS` list (`/:username/status/:id` now, `/compose/tweet` in Phase 5). The desktop sidebar stays.
- **Q2 · How the page finds the post.** ✅ *Decided (Claude's call, delegated 2026-12-05).* Today the feed card passes a hidden router flag `page: 'feeds'`, and the old page uses it to decide whether to look in the feed list or the profile list. Opening a post from the profile page, a notification, or a pasted link sends no flag, so it looks in the wrong list or refetches. **Proposal:** drop the flag. Look in the feed list, then the profile list, then the loaded post; if the post is not found, call `GET /posts/:id`.
- **Q3 · "You liked this post" chip.** ❌ *Dropped 2026-12-05 (after it was built).* The red heart and the count already confirm the like, so the chip only repeated that. The person who gets told about a like is the post's author, through their notifications (Phase 7). Removed with its tests (old T18.8–10).
- **Q4 · Comment replies.** ✅ *Decided:* the reply icon is hidden in Part A, and replies are built in Phase 11 (backend phase B11 + UI). The server's comment model already has a parent `comment` field, but no route serves replies.
- **Q5 · Comment is posted only after the server confirms.** ✅ *Approved.* While the request runs, Send is disabled. On success: the comment is shown, the box clears, and the counts go up (feed, profile, this page). On failure: the text stays and a toast is shown.
- **Q6 · Time format.** ✅ *Decided:* use the same `formatPostTime` as the card, and no separate full-date line. Under a day: "just now", "5min", "3h". Same year: "Dec 3". Earlier year: "Dec 3, 2025". No "Yesterday" or "2d": a date is fine for anything a day or older.
- **Q7 · Where Bookmark lives on this page.** ✅ *Approved.* Screen 9's top bar is `‹ back` on the left and `⋯` on the right. **Proposal:** that top-bar ⋯ opens the same menu as the ⋯ on a feed card (Bookmark / Remove bookmark). The post body below gets no second ⋯.
- **Q8 · One old file still imports from `old/posts/`.** ✅ *Decided (Claude's call, delegated 2026-12-05).* The old feed-card buttons (`old/utils/buttons/Like.js`, still used by the old profile page until Phase 6) import `userLikedComment` from `old/posts/postSlice.js`. Deleting `old/posts/` would break the build. **Proposal:** point that import at the new `features/post/postSlice.ts`, which exports an action of the same name and shape. It is a one-line change in old code. The old file is deleted in Phase 6.

#### Phase 4 test scenarios (*approved 2026-12-05*)
Every scenario renders the real component with `renderWithProviders` and checks what a user sees, by role and text. HTTP is mocked with `jest.mock('lib/http')`. The logged-in user is Ankit (`u1`); the post `p1` is by Virat.

**T16 · Post slice (`features/post/postSlice.ts`, store key `post`)**: reducer and thunk tests, no rendering.
| # | Given | When | Then |
|---|---|---|---|
| 1 | empty slice | `fetchPost('p1')` resolves `{ success: true, post }` | `GET /posts/p1` was called with the auth header. Status goes `loading` → `success`, and `post` is set |
| 2 | empty slice | the server answers `{ success: false }` / the request throws | status `error`, and `error` holds the message (from `toApiError` when it throws) |
| 3 | empty slice | `fetchComments('p1')` resolves | `GET /comment/p1` was called, and `comments` is replaced, in server order |
| 4 | `fetchComments` rejects | — | `commentsStatus` is `error` |
| 5 | post `p1` loaded with 2 comments | `addComment({ postId: 'p1', description: 'Nice' })` resolves | `POST /comment/p1` with `{ description: 'Nice' }`. The new comment is first, and `post.comments` is 3 |
| 6 | the same | `addComment` rejects | comments and count unchanged |
| 7 | a comment with no likes | `toggleCommentLike({ commentId, userId: 'u1' })` twice | `likes` is `['u1']`, then `[]` |
| 8 | post `p1` loaded | `togglePostLike` twice | the same as #7, on `post.likes` |

**T17 · `ScreenHeader` (`components/ScreenHeader`)**
| # | Given | When | Then |
|---|---|---|---|
| 1 | rendered with `title="Comments"` | — | a heading "Comments" and a button "Back" are visible |
| 2 | the router history is `/` → `/virat/status/p1` | click "Back" | the `/` page is shown |
| 3 | opened directly (no history) | click "Back" | it lands on `/`, not off the app |
| 4 | an `action` element is passed | — | it is rendered on the right (found by its label) |

**T18 · Post detail page (`/:username/status/:id`)**
| # | Given | When | Then |
|---|---|---|---|
| 1 | `p1` is in `feed.feeds` | open `/virat/status/p1` | the post text is visible at once, and **no** `GET /posts` call |
| 2 | `p1` is only in `profile.posts` | open it | the same: shown, with no fetch |
| 3 | `p1` is in no list | open it | a "Loading" status is shown, then the post |
| 4 | `GET /posts/p1` fails | open it | the error message and "Try again". Clicking it calls `GET /posts/p1` again |
| 5 | post loaded | — | name "Virat Kohli" and "@virat" link to `/virat`. The text is plain (not a link). `<time>` shows "2h". There is an image with alt text when the post has an attachment |
| 6 | post loaded | — | the header shows the "Comments" heading, "Back" and "More options". Opening "More options" shows "Bookmark" |
| 7 | post not liked | click "Like" | `aria-pressed` turns true, the count goes 0 → 1, `POST /liked/post/p1` |

**T19 · Comment list (on the detail page)**
| # | Given | When | Then |
|---|---|---|---|
| 1 | `GET /comment/p1` returns 2 comments | open the page | 2 `article`s in the "Comments" region, in server order |
| 2 | it returns `[]` | open the page | "No comments yet" |
| 3 | it fails | open the page | the error message and "Try again", which refetches |

**T20 · `CommentRow`**
| # | Given | When | Then |
|---|---|---|---|
| 1 | a comment by Rohit, 1h old, 12 likes | rendered | "Rohit Sharma" links to `/rohit`, and "@rohit", "1h", the text and a "Like" button with "12" are visible. There is no reply button (Q4). The button is named "Like comment", so on the page it is never confused with the post's "Like" |
| 2 | Ankit has not liked it | click "Like comment" | `aria-pressed` true and the count 13 at once. `POST /liked/comment/<id>` is called |
| 3 | that request fails | click "Like comment" | it goes back to unpressed and 12, and a toast says "Couldn't like this comment" |

**T21 · `CommentInput` (sticky bottom)**
| # | Given | When | Then |
|---|---|---|---|
| 1 | empty box | — | the textbox "Add a comment" is shown, and "Send" is disabled |
| 2 | only spaces typed | — | "Send" is still disabled |
| 3 | "  Great knock  " typed | click "Send" | `POST /comment/p1` with `{ description: 'Great knock' }`. While waiting, "Send" is disabled and the text stays |
| 4 | after #3 succeeds | — | the box is empty, the new comment is the first `article`, and the feed post's count went up by 1 |
| 5 | after #3 fails | — | the text "  Great knock  " is still in the box, the comment count is unchanged, and a toast says "Couldn't post your comment" |
| 6 | text typed | press Enter | the same as clicking "Send". Shift+Enter adds a new line |

**T9 · Mobile shell, added:**
| 6 | 375px, logged in | open `/virat/status/p1` | no "Home" bottom-nav link and no logo header. On `/`, both are shown |

**Updated existing tests:** `App.test.tsx` mocks the new page instead of `old/posts/PostPage`. T15.3 checks the post link only, without router state (Q2).

#### Phase 4 build notes (2026-12-05)
- **Back (T17):** history v5's `idx` in `window.history.state` decides it (0 = the page the app was opened on, and it survives a refresh). The location key `'default'` only marks a first browser entry and is lost on refresh, so it was not used. The Back tests therefore run under `BrowserRouter` in jsdom instead of `MemoryRouter`. Same scenarios, and the "previous page" is a profile page so the home fallback can't make it pass by accident.
- **Shared:** `features/post/AuthorLine.tsx` (name · @handle · time) is used by the card, the detail page and comments. `FeedError` moved to `components/ErrorMessage/` (now its second user). `lib/toggleId.ts` is used by both slices.
- **Layout:** both layouts' `<main>` is now a flex column that fills the height, so a page can use `flex={1}` (the detail page does, so its comment box sits at the bottom with no stray scroll).
- **Comments race:** the slice ignores a comments response for a post that is no longer open (`commentsFor`).
- **Mobile Enter:** Enter sends on mobile keyboards too, so a new line in a comment needs a hardware keyboard (Shift+Enter). Revisit if users want multi-line comments on phones.
- **Checked in the browser** (desktop, plus 390px light and dark): full-screen on mobile, comment box at the bottom, empty state, and Back from a direct load going to `/`. Like and posting a comment were not clicked on the real account, because that writes real data; they are covered by T18 and T21.

**Not covered by tests, checked manually** (jsdom does not apply CSS states or real layout): no focus ring or grey after a click or tap, the scale on like/share/send only, the sticky input above the mobile keyboard, 44px tap targets, and light and dark mode.

### Phase 5 — Create post
Branch: `feature/redesign-05-create-post`
- Full-screen layout on mobile (Cancel · Create Post · Post) and the desktop card layout.
- Text area with a `0/500` counter (Q1), one image preview with ✕, and the emoji picker.
- Action row: **Image only.** Video, Poll, Tag, Location and the visibility selector stay hidden until Phase 12.
- **Delete:** `features/old/tweet/`.
- **Exit:** posting text and an image works.

Mockup reference: Showcase, top-right "Create a Post" (desktop). The plan's mobile header (Cancel · Create Post · Post) has no mockup screen.

#### Phase 5 open questions (*decided 2026-12-05*)
- **Q1 · Limit is 500 characters; the server enforces nothing yet.** ✅ *Decided 2026-12-05: 500, not 280.* `POST /posts` (`backend`: `middleware/post.js`) saves `description` and `attachment` as sent: no length limit, empty posts accepted, `attachment` stored as any object. Phase 5 enforces 1–500 characters (or an image with no text) on the client, which is a UX guard only. The server rule is in **B12** (see there).
- **Q2 · How images are uploaded, then and now.** ✅ *Approved 2026-12-05: stay on Cloudinary; Phase 5 keeps the unsigned upload and sends two fields; signed uploads in B12.*
  - **Today's code (2021):** the browser uploads straight to Cloudinary with an **unsigned preset**, then posts the **whole upload response** (public_id, signature, version…) as `attachment`, and the server stores it unchecked. Anyone who reads the bundle has the preset name and can upload to the account; anyone can post an `attachment` pointing anywhere.
  - **Current practice:** keep direct browser-to-cloud uploads (the file never passes through our server), but make them **signed**: the server, for a logged-in user, returns a short-lived signature (Cloudinary signed upload; the S3 equivalent is a presigned URL). The API secret stays on the server. When the post is created, the server accepts only the asset id and checks it belongs to our account/folder, instead of trusting a URL from the client.
  - **Alternatives:** (a) upload through our own server (multer → Cloudinary/S3): simplest to secure, but every image costs server bandwidth and memory; (b) S3 presigned URLs + a CDN: no Cloudinary, but you lose its free resizing and format conversion (`f_auto,q_auto`, serving WebP/AVIF), which the feed benefits from. **Recommendation:** stay on Cloudinary, move to signed uploads in **B12**, a small client swap (`uploadImage` gets its signature from our API first).
  - **For Phase 5 (no backend change allowed):** keep the unsigned upload, and send only `{ secure_url, original_filename }`, the two fields every reader (new and old) uses. Older posts keep their full objects; nothing breaks.
- **Q3 · The draft is kept, but typing doesn't touch Redux.** ✅ *Decided 2026-12-05.* Typing updates the page's own state only, so nothing outside the composer re-renders per keystroke. A small `compose` slice holds the draft (text + attached image): the page reads it when it opens and writes it back **once, when it closes** (Back, a nav link, anything that unmounts it). It is cleared after a successful post and on log out (logout today resets only `auth`, so the slice listens for `userClickedLogOut`). The store key `tweet` is replaced by `compose` (only `old/tweet/` reads `tweet`, and it is deleted). Limits: the draft survives navigation, not a page refresh or closing the tab. Keeping it across refresh means `localStorage`, which would leave a user's draft on a shared device; not done unless you ask.
- **Q4 · One layout, the Post button moves by width.** ✅ *Back arrow decided 2026-12-05.* Both widths use `ScreenHeader` ("Create a Post", ← Back), as in the desktop mockup and the Comments page, not a "Cancel" text button. **Post** sits in the header's action slot on mobile, where the keyboard can't cover it, and bottom-right on desktop, as in the mockup. Body: avatar, then the text area with the 😊 button inside it, then the counter, the image preview and the action row (🖼 Image only). The desktop mockup's dashed "Add Photos or Videos" drop zone is skipped (no drag-and-drop): it belongs with multiple images in Phase 12. `/compose/tweet` joins `FULL_SCREEN_PATHS`.
- **Q5 · After posting.** The new post is added to the top of the feed (`addNewFeed`, whose TODO is removed now that this page uses it), and the draft is cleared. The page then goes to `/` with `replace`, so Back doesn't reopen an empty composer. As before, `profile.posts` isn't touched (Phase 6 rewrites it). On failure the text and image stay and a toast is shown, the same rule as comments (Phase 4 Q5).
- **Q6 · Image upload limits.** The file picker accepts JPG, PNG, GIF and WebP up to **10 MB** (the mockup's "Up to 10MB"). Anything else is rejected with a toast **before** uploading. This only guards the UX: the preset name is in the client bundle, so anyone can call it directly. The upload goes to `REACT_APP_IMAGE_UPLOAD` with plain `axios`, never through `lib/http`, so the JWT is never sent to Cloudinary (tested). An image that is uploaded and then removed, or abandoned, stays on Cloudinary. It can't be deleted from an unsigned client; accepted until B12.
  - **Owner check (Cloudinary console, not code):** Settings → Upload → Upload presets → the preset named in `REACT_APP_UPLOAD_PRESET`. Confirm: *Signing mode* is Unsigned (the current code needs it); *Allowed formats* is `jpg,png,gif,webp`; *Folder* is fixed; *Overwrite* is off and *Unique filename* is on (so a caller can't replace an existing image); an *Incoming transformation* such as `c_limit,w_2048,h_2048` caps stored size. A per-preset byte limit may not exist; the account plan's maximum image size applies (check Settings → Account/Usage). Record what you find here.
  - **Checked 2026-12-05:** Signing mode is *Unsigned*. Allowed formats, folder, overwrite, unique filename and incoming transformation: *not yet checked*.
  - **Why it isn't switched to signed now:** a signed preset needs a signature from our server for every upload. That endpoint doesn't exist until B12, so switching today would break every image upload. Order: B12 ships `POST /uploads/signature` → the client uses it → **then** switch the preset to *Signed*. Until then, tighten the unsigned preset with the settings above.
- **Q7 · Emoji picker.** Keep the installed `emoji-picker-react@3.4.8` (no new dependency; v4 has a different API, so no upgrade here). Phase 10 lazy-loads it. A picked emoji is inserted **at the cursor**, not appended at the end as before.
- **Q8 · The counter counts characters as users see them.** `Array.from(text).length` (code points), so 🏏 counts as 1, not 2. Joined emoji such as family emoji count as several; accepted. The counter shows `n/500` and turns red over the limit. B12 must count the same way on the server.

#### Phase 5 test scenarios (*approved 2026-12-05*)
The page is `features/compose/CreatePost.tsx` at `/compose/tweet`. `jest.mock('lib/http')` covers `POST /posts`. The Cloudinary call lives in `features/compose/api.ts` (`uploadImage`) and is mocked with `jest.mock` on that module, except in T24.1, which checks the request itself. `emoji-picker-react` is mocked with a single "🏏" button (the real picker needs canvas and layout, which jsdom lacks). The logged-in user is Ankit (`u1`).

**T22 · Composer (`/compose/tweet`)**
| # | Given | When | Then |
|---|---|---|---|
| 1 | page opened | — | the "Create a Post" heading, "Back", Ankit's avatar, the textbox "What's on your mind?", "0/500" and a disabled "Post" button |
| 2 | — | type "Hello" | "5/500", and "Post" is enabled |
| 3 | — | type only spaces | "Post" stays disabled |
| 4 | — | type 501 characters | "501/500", the textbox has `aria-invalid`, and "Post" is disabled |
| 5 | "  Hello  " typed | click "Post" | `POST /posts` with `{ description: 'Hello' }` (no `attachment` key). While waiting, "Post" is disabled |
| 6 | after #5 succeeds | — | it lands on `/`, the new post is first in `feed.feeds`, and opening `/compose/tweet` again shows an empty box |
| 7 | after #5 fails | — | still on the page, the text is still there, and a toast says "Couldn't create your post" |

**T23 · Emoji**
| # | Given | When | Then |
|---|---|---|---|
| 1 | — | click "Add emoji" | the picker is shown, and clicking "Add emoji" again hides it |
| 2 | "Hi there" typed, cursor after "Hi" | pick 🏏 | the text is "Hi🏏 there" |
| 3 | "🏏" typed | — | "1/500" |

**T24 · Image**
| # | Given | When | Then |
|---|---|---|---|
| 1 | — | `uploadImage(file)` (real module, axios mocked) | a POST to `REACT_APP_IMAGE_UPLOAD` with FormData holding `file` and `upload_preset`, and **no** `Authorization` header |
| 2 | — | choose `photo.png` with "Add image" | an "Uploading image" status is shown and "Post" is disabled. Then a preview `img` with alt "photo.png" and a "Remove image" button |
| 3 | image attached, no text | click "Post" | "Post" was enabled, and `POST /posts` with `{ description: '', attachment: { secure_url, original_filename } }` and nothing else from the upload response |
| 4 | image attached | click "Remove image" | no preview, and "Add image" is available again |
| 5 | image attached | — | "Add image" is disabled (one image only) |
| 6 | — | choose a PDF / a 10 MB + 1 byte PNG | no upload call, and a toast: "Choose a JPG, PNG, GIF or WebP image" / "Images must be 10 MB or smaller" |
| 7 | the upload fails, or answers without `secure_url` | choose a PNG | no preview, a toast "Couldn't upload the image", and any typed text is unchanged |

**T25 · Draft**
| # | Given | When | Then |
|---|---|---|---|
| 1 | "Half a thought" typed and a PNG attached | click "Back", then open `/compose/tweet` again | the text and the image preview are back |
| 2 | text being typed | each keystroke | the `compose` slice is unchanged until the page closes (checked through the store, not render counts) |
| 3 | a saved draft | log out | the `compose` slice is empty |

**T9 · Mobile shell, added:**
| 7 | 375px | open `/compose/tweet` | no bottom nav and no logo header. "Post" is in the top bar, beside the "Create a Post" heading |

**T10 · Desktop shell, added:**
| 4 | 1280px | open `/compose/tweet` | the sidebar is shown, and "Post" is **not** in the top bar (it is at the bottom of the form) |

**Updated existing tests:** T3.1 replaces the `tweet` key with `compose`. `App.test.tsx` renders the real Create post page (no stub; it makes no request on open).

#### Phase 5 build notes (2026-12-05)
- **Mocks:** only axios and `emoji-picker-react` are faked (see Tests). T24.1 lives in `features/compose/api.test.ts`.
- **Draft:** `useDraft` saves to the `compose` slice in its unmount cleanup; after a successful post it clears instead. An upload still running when the page closes is lost from the draft (its result arrives after the save); accepted.
- **Emoji:** the picker runs with `native`, so it shows system emoji and loads no images from a third-party CDN. After an emoji is inserted, the cursor is put back right after it.
- **Image input:** a real, visually hidden `<input type="file" aria-label="Add image">` with a styled `<label>`, so keyboard and screen-reader users reach the native control.
- `emoji-picker-react` 3.x has no types: `types/emoji-picker-react.d.ts` declares the part we use.

**Not covered by tests, checked manually:** the real emoji picker's position and look, the preview's rounded corners, 44px tap targets, the Post button staying above the mobile keyboard, and light and dark mode. A real post with an image is posted only if you OK it, because it writes to the real account and Cloudinary.

### Phase 6 — Profile and Edit Profile
Branch: `feature/redesign-06-profile`
- Profile layout:
  - Banner area with a gradient placeholder until cover upload exists.
  - Overlapping avatar, an Edit Profile or Follow pill, and ⚙.
  - Bio, "Joined" date (if `createdAt` is returned) and counts.
- Chakra `Tabs`: **Posts · Bookmarks** (own profile only) (D2). Bookmarks now live here (D1). `/:username/bookmarks` redirects to the profile with the Bookmarks tab selected.
- Other users' profiles use the same layout with Follow.
- **Edit Profile dialog** (D3, changed by CR1):
  - The existing fields (first name, last name, bio) with a `/160` counter, and Save.
  - Delete the old `EditProfileModal`.
- **Delete:** `features/old/profile/`.
- **Exit:** profile viewing, follow and edit work. The old `EditProfileModal` is gone.

Mockup reference: UI Mockup, bottom row: the profile (middle) and "Update Profile" (right).

#### Phase 6 open questions (*decided 2026-12-05/06*)
What the server does today was read on `backend` (`routes/profile.route.js`, `bookmarks.route.js`, `follow.route.js`, `middleware/user.js`, `models/user.model.js`).

- **Q1 · No "Joined" date.** ✅ *Decided 2026-12-05.* The user schema has no `timestamps`, so no user has a `createdAt`. Under the Part A rule it stays hidden. **Proposal:** add `timestamps: true` to the user model in **B11**. Existing users will still have no date, so the UI shows "Joined" only when the field is present.
- **Q2 · The profile needs only one request.** `GET /profile/posts/:username` already returns `{ posts, user }` (newest first). **Proposal:** the page calls only that endpoint. `GET /profile/:username` is no longer used.
- **Q3 · An unknown username never gets an answer.** ✅ *Decided 2026-12-05.* Every user has a username (signup requires one), so this only happens for a mistyped or stale link, such as `/ankti` or a link to a deleted account. Both profile routes read `userDetails.password` / `userDetails._id` on `null`. That throws inside an async handler, which Express 4 doesn't catch, so the request hangs until the host times out. (The server's error middleware also has the wrong signature, so it never runs.) **Proposal:** the client shows the shared `ErrorMessage` with "Try again" when the request fails. It can't tell "no such user" apart from other errors until **B11** returns a 404, and then it shows "This account doesn't exist".
- **Q4 · Tabs are paths, not a redirect.** ✅ *Decided 2026-12-05.* The plan says `/:username/bookmarks` redirects to the profile with the Bookmarks tab selected. **Proposal:** make each tab its own route instead. `/:username` is Posts and `/:username/bookmarks` is Bookmarks. Clicking a tab navigates, Back moves between tabs, and a link opens straight on its tab. It also keeps the desktop sidebar's "Bookmarks" item highlighted (a redirect would highlight "Profile" instead), and Phase 11 adds `/replies` and `/likes` the same way. `/bob/bookmarks` (someone else's) redirects to `/bob` with `replace`.
- **Q5 · Edit Profile fields.** ✅ *Decided 2026-12-06: First name and Last name stay two fields until B11; email not editable.*
  - **"First name" and "Last name"**, as the server stores them. Both are required, as on Sign up today. After **B11** adds a single `name` (one word allowed), this page and Sign up (Phase 16) switch to one "Name" field, as in the mockup.
  - **Bio** has a `n/160` counter, counted in code points the same way as the composer (Phase 5 Q8).
  - **Email is not editable**, although the old modal allowed it. The server checks neither the format nor uniqueness, and lets you change it without re-entering your password, which is the usual account-takeover route. Whether users need to change their email at all is decided in **B11**.
  - `POST /user/details` overwrites all four fields, so the current email is sent back unchanged.
  - Client rules (a UX guard only): each name is trimmed, required, and at most 50 characters. The bio is at most 160. The server enforces none of this, and **B11** adds it (400 with a `message`).
- **Q6 · Saving is not optimistic** (the same rule as comments and posts):
  - **Save Changes** is disabled while nothing has changed, while a field is invalid, and while a save is in flight.
  - **On success:**
    - `auth.user` is replaced with the server's user, through a new one-line `userUpdated` reducer in the old `authSlice`.
    - Your posts in the feed and on your profile show the new name.
    - The page goes to `/<username>` with `replace`.
  - **On failure:** the fields keep their values, and a toast says "Couldn't save your profile".
  - **Back** discards unsaved edits without asking.
  - The old `updateProfile` thunk in `authSlice` loses its only user and is deleted.
  - Comment rows keep showing the old name until reloaded; accepted.
- **Q7 · Follow button.**
  - **Where it lives:** a new `features/profile/FollowButton.tsx`. It moves to `components/` in Phase 7, when notifications need it. The old screens under `old/user/` keep the old button until Phase 8.
  - **Optimistic update:** it toggles `auth.user.following` (the existing `updateUserFollowing`) and the viewed profile's follower count.
  - **On failure:** both changes are undone, and a toast says "Couldn't follow @bob" (or "Couldn't unfollow @bob").
  - **Labels:** "Follow", or "Following" with `aria-pressed`.
  - **No success toast:** the old "You followed @bob" toast is dropped, because the button already shows the change (the same reasoning as Phase 4 Q3).
- **Q8 · ⚙ moves onto your own profile only.** As decided in Phase 2 Q4, `SettingsMenu` moves to `features/profile/` and is removed from the mobile header and from the desktop sidebar's account block. Dark mode and Log out are then reached only from your profile, as in the mockup. The existing shell tests for the menu move with it.
- **Q9 · Layout.**
  - **Banner:** a gradient placeholder.
  - **Avatar:** overlaps the banner, with no camera icon (uploading an avatar is Phase 11).
  - **Beside the avatar:** the Edit Profile (or Follow) pill and ⚙.
  - **Below:** the name, @handle and bio, then "N Following · N Followers". The mockup shows no posts count.
  - **Counts link to the old follower screens:** `/@<username>/following` and `/followers`. Those screens expect the `@` until Phase 8.
  - **Mobile shell kept:** the profile page keeps the header and the bottom nav. The mockup shows no app header there, but removing it would also remove the 🔔. *Reversed by Phase 8 CR5 (2026-12-07): no header on profile pages.*
  - **Edit Profile page:**
    - Full-screen: `/settings/profile` joins `FULL_SCREEN_PATHS`.
    - `ScreenHeader` titled "Edit Profile", to match the button that opens it.
    - Save Changes sits at the bottom of the form at both widths, as in the mockup.
- **Q10 · Store.** A new `features/profile/profileSlice.ts` replaces the old one under the `profile` key. Nothing old reads `profile` after this phase.
  - **Holds:** the open profile (`user`, `posts`, status) and the bookmarks list (posts, status). Both are fetched each time the page or tab opens, so neither is ever stale.
  - **Kept in step by other features:** likes and the comment count, and the author's name after an edit. `usePostLike`, `usePostBookmark` and `useAddComment` are pointed at the new slice.
  - **Cleared on log out**, like `compose`, so the next user never sees the previous user's bookmarks.
  - **Unbookmarking on the Bookmarks tab:** the post leaves the list at once, because the list is filtered by `auth.user.bookmarks`. It comes back if the request fails.
- **Q12 · A tab bar with one tab is not rendered.** ✅ *Decided 2026-12-05, for every screen.* Another user's profile has only Posts, so it shows no tab bar. The feed's lone "For You" tab is removed too: `FeedTabs` is deleted, and Phase 11 brings a tab bar back when "Following" exists. Recorded in [Cross-cutting rules](#cross-cutting-rules-every-phase).
- **Q11 · ⚠️ Server data leaks found while reading the routes (not fixed in this phase, no backend changes allowed).** ✅ *Decided 2026-12-05: fixed in B0.*
  - `GET /bookmarks` populates each post's `user` without removing `password`. **Every bookmarked post's author's bcrypt hash is sent to the client.**
  - `GET /profile/posts/:username` returns any user's `email` and their `bookmarks` list to any logged-in user.
  - **Proposal:** add both to **B0**, because they are live leaks rather than features. Fix with `.select('-password -email -bookmarks')` on populates and profile reads, and return the full user only to its owner.
  - **The client can't hide them:** the data is already in the network response. The new types read only the fields they need.
- **Deletes (as in the migration map):**
  - `features/old/profile/`.
  - `old/utils/post/`, `old/utils/buttons/` and `old/utils/servercalls/`. The `old/utils/index.js` barrel is trimmed, because `old/index.js` still takes `UserAvatar` from it until Phase 8.
  - The old `updateProfile` thunk.
  - `layouts/AppShell/SettingsMenu.tsx`, which moves (Q8).

#### Phase 6 test scenarios (*approved 2026-12-06*)
- **Under test:** `features/profile/Profile.tsx` at `/:username` and `/:username/bookmarks`, and `features/profile/EditProfile.tsx` at `/settings/profile`.
- **Mocks:** our server is mocked with `jest.spyOn(http, 'get' | 'post')`. Nothing of ours is mocked.
- **Users:** the logged-in user is Ankit (`u1`, first name "Ankit", last name "Singhania", bio "Cricket fan", following 3). The other user is Bob (`u2`, 5 followers).

**T26 · Profile (`/:username`)**
| # | Given | When | Then |
|---|---|---|---|
| 1 | `/ankit`, two posts | opened | One `GET /profile/posts/ankit`. Heading "Ankit Singhania", "@ankit", "Cricket fan", and "3 Following" / "N Followers" as links to `/@ankit/following` and `/@ankit/followers`. An "Edit Profile" link to `/settings/profile`, a "Settings" button, and tabs "Posts" (selected) and "Bookmarks". Both posts are shown as cards. No "Joined" text |
| 2 | `/bob` | opened | A "Follow" button. No "Edit Profile", no "Settings", and no tab bar at all (only one tab, Q12). Bob's posts are shown |
| 3 | a user with no bio and no posts | opened | No bio paragraph, and "No posts yet" |
| 4 | the request is pending | — | A loading status |
| 5 | the request fails | click "Try again" | An error with "Try again", which requests again |
| 6 | `/ankit` is open | go to `/bob` | Bob's profile and posts, never Ankit's |
| 7 | a post on the profile | click its like | The heart count goes up (the like reaches the profile slice) |

**T27 · Bookmarks tab**
| # | Given | When | Then |
|---|---|---|---|
| 1 | `/ankit` | click "Bookmarks" | The URL is `/ankit/bookmarks`, the tab is selected, there is one `GET /bookmarks`, and the bookmarked posts are shown |
| 2 | 1280px | open `/ankit/bookmarks` directly | The Bookmarks tab is selected, and the sidebar's "Bookmarks" link is the current page |
| 3 | no bookmarks | open the tab | "No bookmarks yet" |
| 4 | a bookmarked post in the list | "Remove bookmark" from its ⋯ menu | It leaves the list. If the request fails, it is back, with the existing toast |
| 5 | — | open `/bob/bookmarks` | It lands on `/bob`, with no tab bar and no `GET /bookmarks` |
| 6 | the request fails | open the tab | An error with "Try again" |

**T28 · Follow (`/bob`)**
| # | Given | When | Then |
|---|---|---|---|
| 1 | not following Bob, 5 followers | click "Follow" | "Following" (`aria-pressed="true"`), "6 Followers", and `POST /follow` with `{ followId: 'u2' }` |
| 2 | following Bob | click "Following" | "Follow", and the count goes down by one |
| 3 | the request fails | click "Follow" | The button and count go back, and a toast says "Couldn't follow @bob" |

**T29 · ⚙ menu (moved from AppShell tests)**
| # | Given | When | Then |
|---|---|---|---|
| 1 | `/ankit` | open "Settings" | "Dark mode" and "Log out" items |
| 2 | — | "Dark mode" | The app is dark, and the item reads "Light mode" |
| 3 | — | "Log out" | The token is cleared, it lands on `/login`, and the `profile` slice is empty |

**T30 · Edit Profile (`/settings/profile`)**
| # | Given | When | Then |
|---|---|---|---|
| 1 | — | opened | Heading "Edit Profile", "Back", "First name" "Ankit", "Last name" "Singhania", "Bio" "Cricket fan", "11/160", and a disabled "Save Changes". No email field and no dialog |
| 2 | — | change the bio | The counter updates, and "Save Changes" is enabled |
| 3 | — | a 161-character bio | "161/160", the bio has `aria-invalid`, and Save is disabled |
| 4 | — | clear "First name" or "Last name" (or type only spaces) | That field has `aria-invalid`, and Save is disabled |
| 5 | — | a 51-character first name | It has `aria-invalid`, and Save is disabled |
| 6 | First name " Mary Ann ", Last name " Smith ", Bio " Hi " | click "Save Changes" | `POST /user/details` with `{ user: { firstname: 'Mary Ann', lastname: 'Smith', email: <unchanged>, bio: 'Hi' } }`. Save is disabled while it is waiting |
| 7 | #6 succeeds | — | It lands on `/ankit`. `auth.user.fullname` is "Mary Ann Smith", and Ankit's posts in `feed.feeds` show it |
| 8 | #6 fails | — | Still on the page with the values kept, and a toast says "Couldn't save your profile" |
| 9 | something edited | click "Back" | Nothing is sent |
| 10 | `/ankit` | click "Edit Profile" | It lands on `/settings/profile` |

**T31 · `profileSlice`**
| # | Then |
|---|---|
| 1 | `fetchProfile` pending → loading. Fulfilled → `user` and `posts` are set. Rejected, or `success: false` → error |
| 2 | `fetchBookmarks`: the same three states |
| 3 | `togglePostLike` and the comment-count increment change the post in `posts` and in `bookmarks`, and ignore unknown ids |
| 4 | The follower toggle adds or removes the follower on `user` only when it is the profile being viewed |
| 5 | `userUpdated` renames the author on that user's posts |
| 6 | `userClickedLogOut` → the initial state |

**T9 · Mobile shell, added:**
| 8 | 375px | open `/settings/profile` | No bottom nav and no logo header |
| 9 | 375px | open `/ankit` | The bottom nav is shown, and the header has no "Settings" button |

**T10 · Desktop shell, added:**
| 5 | 1280px | any page | The sidebar has no "Settings" button |

**T13 · Feed, changed:** the "single For You tab" test becomes: the feed shows **no** tab bar (Q12).

**Updated existing tests:**
- T3.1 now covers the new `profile` slice.
- The three AppShell ⚙ tests move to T29.
- `Feed.test.tsx`: the For You tab test is replaced (see above).
- `App.test.tsx` renders the real profile page.


#### Phase 6 build notes (2026-12-06)
- **Store:** `features/profile/profileSlice.ts` replaces the old slice under `profile`. It remembers which username it last requested, so a slow answer for an earlier profile is dropped instead of overwriting the current one.
- **`userUpdated`** is a new reducer in the old `authSlice`, which the feed and profile slices also listen to. It replaces `updatePostUserDetails`, and the old `updateProfile` thunk is deleted.
- **Like, comment and bookmark hooks** now update the new slice. The old "refetch bookmarks" flag (`updateBookmarkStatus`) is gone: the Bookmarks tab fetches each time it opens.
- **`countChars`** moved to `lib/countChars.ts`, because the bio counter is its second user.
- **⚙ menu:** `SettingsMenu` moved to `features/profile/`.
- **Tabs:** `FeedTabs` is deleted (Q12).
- **Tests:** the profile tests render the real `App`, because Log out lands on the old login screen, which needs the old `ThemeProvider`.
- **CR1 (built):**
  - `EditProfileModal.tsx`, opened by `useEditProfileDialog`, which keeps the open state in history state. Closing (Cancel, ✕, Back, or a successful save) goes back one history entry.
  - The form mounts with the dialog, so reopening always starts from the saved values.
  - The `/settings/profile` route is removed.
- **CR2 (built):** `Loader` is inline by default (`flex: 1`, at least 240px tall, centred). `fullScreen` is used only by `RequireAuth` and the old `AuthLayout`. The feed and profile pages are now flex columns, so the ball centres in the remaining height.
- **Flaky test, found and fixed:** T30.8 (`success: false`) failed now and then in full runs.
  - **Cause (confirmed with a probe):** Chakra renders toasts into one shared manager on `<body>`, outside each test's container. The first case's "Couldn't save your profile" toast was still on screen when the second case started, so the second case could match two elements, or pass on a stale toast.
  - **Fix:** `setupTests.ts` closes all toasts after each test and waits until they are gone.
- **CR3 (built):**
  - `profile.mine` with `fetchMyProfile` (the same payload creator as `fetchProfile`).
  - The feed, your profile and your bookmarks keep `success` while refreshing, and ignore a failed refresh.
  - `useFeed` fetches on every visit.
  - `feed`, `post` and `profile` reset on log out.
- **CR4 (built):** `ScreenHeader` takes either `title` or `hiddenTitle`; the post page uses `hiddenTitle="Post"`.

**Not covered by tests, checked manually:**
- the banner gradient and avatar overlap at mobile, tablet and desktop widths
- light and dark mode
- the mobile bottom nav on `/ankit/bookmarks`: no item is highlighted there, because Profile's link matches `/ankit` only

#### Phase 6 change requests (*approved 2026-12-06*)
- **CR1 · Edit Profile becomes a modal at every width.** This reverses **D3** (full page). The Phase 6 exit criterion "No modal remains" becomes "`EditProfileModal` (old) is gone".
  - **Opened by** the "Edit Profile" button (no longer a link) on your own profile. The URL stays `/:username`. The modal is opened through history state, so the browser or Android Back button closes it instead of leaving the profile. (Browsers keep history state across a refresh, so refreshing with the dialog open reopens it; Back still closes it.)
  - **Desktop:** a centred dialog about 480px wide.
  - **Mobile:** the same dialog, nearly full width, scrolling inside. *Save sits in the dialog header* (Cancel · Edit Profile · Save), because a Save button at the bottom would be hidden behind the on-screen keyboard. This is the same reasoning as Create post (Phase 5 Q4).
  - **Fields and rules unchanged:** First name, Last name, Bio `/160`, no email, not optimistic.
  - **Closing:** Cancel or ✕ discards the edits. Saving closes the dialog, and the profile shows the new name at once.
  - **Removed:** the `/settings/profile` route and its `FULL_SCREEN_PATHS` entry. They were never released, so no redirect is needed.
- **CR2 · The loader sits where the content loads.** Today `Loader` is a fixed overlay over the whole window. With the desktop sidebar on screen, it looks off-centre.
  - **New behaviour:** inline by default. It fills and centres in the area it replaces (at least 240px tall): the main column for a page, or the tab panel for the Bookmarks tab, with the profile header still shown above it.
  - **Full-screen kept** only where there is no shell yet: the token check in `RequireAuth`, and the old auth screens (a `fullScreen` prop).
  - **Old screens** (notifications, search, followers) get the inline loader too, until Phases 7 and 8 rebuild them.

**T30 · Edit Profile, revised (replaces the page scenarios):**
| # | Given | When | Then |
|---|---|---|---|
| 1 | `/ankit` | click "Edit Profile" (a button) | A dialog "Edit Profile" with First name, Last name, Bio, "11/160", and a disabled Save. No email field. The URL is still `/ankit` |
| 2–5 | dialog open | the same field rules as before (bio counter and limit, empty or spaces-only names, names over 50) | unchanged |
| 6 | edited, with spaces | click "Save" | The same trimmed request as before. Save is disabled while it waits |
| 7 | #6 succeeds | — | The dialog closes. The profile heading, `auth.user` and the feed show "Mary Ann Smith" |
| 8 | #6 fails | — | The dialog stays open with the values kept, and the toast "Couldn't save your profile" |
| 9 | something edited | click "Cancel" (and separately ✕) | The dialog closes and nothing is sent. Reopening shows the saved values, not the discarded ones |
| 10 | dialog open | browser Back | The dialog closes, still on `/ankit` |
| 11 | 375px | dialog open | "Save" is in the dialog's header |

**T32 · Loader placement:**
| # | Given | When | Then |
|---|---|---|---|
| 1 | 1280px, feed loading | — | The "Loading" status is inside `main`, not in the sidebar's column or on `<body>` |
| 2 | `/ankit/bookmarks`, profile loaded, bookmarks loading | — | The status is inside the Bookmarks tab panel, and the profile heading is visible |
| 3 | post detail loading | — | The status is inside `main` |
| 4 | a saved token being verified | — | The status is full-screen, and no shell is rendered (unchanged) |

**Removed:** T9.8 (`/settings/profile` full-screen) and the `App.test` row for `/settings/profile`.

#### Phase 6 change requests 3–4 (*approved 2026-12-06, built*)
- **CR3 · Keep what was loaded, refresh quietly ("stale-while-revalidate"), only where a page is revisited often.** Decided 2026-12-06:
  | Screen | Kept between visits? | Why |
  |---|---|---|
  | **Your own profile** (posts) and **your Bookmarks** | ✅ Yes | You come back to them often |
  | **The feed** | ✅ Yes, now also refreshed in the background on return | Today it loads once per session and never refreshes |
  | **Someone else's profile** | ❌ No: loader on every visit | Rarely revisited; storing every profile you open would grow without limit |
  | **Post page and its comments** | ❌ No: loader on every visit | Rarely reopened; comment lists can be large |
  | **Notifications** (Phase 7) | ✅ Yes, when built | Recorded in Phase 7 |
- **What "kept" means:**
  - **First visit:** the loader, as now.
  - **Later visits:** the stored data shows at once with no loader, a background request runs, and the screen updates when it answers.
  - **A failed background refresh** keeps the stored data and shows no error. The error screen appears only when there is nothing to show.
- **Store:**
  - `profile.mine` holds your own profile and posts, separate from the profile being viewed.
  - `profile.bookmarks` holds your bookmarks.
  - `feed.feeds` holds the feed.
  - Likes, comment counts and renames update the stored copies too, so a revisit never shows an older state than you just saw.
- **Bug fixed here:** the feed is **not cleared on log out**, so the next person to log in on the same browser sees the previous user's feed until they refresh. `feed`, `post` and `profile` all reset on `userClickedLogOut`.
- **Trade-off:** when a background refresh answers, the feed can change while you look at it (a new post appears at the top). A "N new posts" pill instead would be a Phase 11 feature.
- **Not done here: RTK Query.** It needs `@reduxjs/toolkit` 1.6+ (installed: 1.5.1) and a rewrite of how every slice fetches. That is an architecture decision for later.
- **CR4 · Post page header has no "Comments" title.** Decided 2026-12-06: the page is the post, not a comments page.
  - The header keeps Back on the left and ⋯ on the right, with nothing between them.
  - `ScreenHeader`'s `title` becomes optional.
  - A visually hidden `<h1>Post</h1>` stays, so screen-reader users still get a page heading.
  - The comments list keeps its own "Comments" landmark label.

**T33 · Keep and refresh:**
| # | Given | When | Then |
|---|---|---|---|
| 1 | `/ankit` (you) loaded, then `/bob` opened | go back to `/ankit` | Your heading and posts show at once, with no "Loading" status. `GET /profile/posts/ankit` is called again, and a new bio from its answer shows |
| 2 | `/ankit` loaded, then left | come back, and the background request fails | Your profile stays, with no error and no "Try again" |
| 3 | `/bob` loaded, then `/ankit` opened | go back to `/bob` | "Loading" is shown again, and Ankit's data never shows on Bob's page |
| 4 | Bookmarks loaded, then the Posts tab opened | open Bookmarks again | The bookmarked posts show at once with no loader, and `GET /bookmarks` is called again |
| 5 | the feed loaded, then another page opened | go back to `/` | The posts show at once with no loader, `GET /feeds` is called again, and a new post from its answer appears first |
| 6 | a post on `/ankit` liked, then `/bob` opened | go back to `/ankit` | Before the refresh answers, the post still shows the like |
| 7 | post `p1` opened, then left | open `p1` again | Its comments load again with the loader (not kept, unchanged) |
| 8 | the feed, your profile and bookmarks loaded | log out | `feed`, `post` and `profile` are back to their initial state |

**T34 · Post page header:**
| # | Given | When | Then |
|---|---|---|---|
| 1 | a post page | opened | There is no visible "Comments" title, and "Back" and "More options" are shown. A level-1 heading "Post" exists for screen readers |
| 2 | — | — | The comments list is still the "Comments" region |

**Replaced:** the Feed test "does not refetch a feed that is already loaded" becomes T33.5. PostDetail's "the header shows Comments" test becomes T34.1. The slice tests for `profile.mine` are added to T31.
### Phase 7 — Notifications
Branch: `feature/redesign-07-notifications`
- Opened from the 🔔 in the header (mobile) and the sidebar (desktop).
- Filter tabs All / Likes / Comments / Follows. Filtering happens on the client.
- Row designs per type: post thumbnail for likes, quoted comment bubble, and a "Follow back" pill that reuses `FollowButton`.
- **Kept between visits** (Phase 6 CR3): stored notifications show at once, and a refresh runs in the background.
- **Delete:** `features/old/notification/`.

Mockup reference: UI Collage, screen 2 "Notifications".

#### Phase 7 open questions (*decided 2026-12-06*)
Server fixes are deferred to a later backend phase (decided 2026-12-06). Phase 7 ships against today's server.
What the server does today was read on `backend` (`models/notification.model.js`, `routes/notification.route.js`, `middleware/notification.js`, `liked.js`, `comment.js`, `post.js`, `routes/follow.route.js`).

- **Q1 · ⚠️ The server notifies the wrong people, and never for follows.** ✅ *Decided 2026-12-06: build the follow row now; hide the Follows tab.* Three of the four row designs in the mockup can't be built truthfully today:
  | Type | Who the server notifies | What that means for the mockup |
  |---|---|---|
  | `LIKED_TYPE` | **The liker's followers**, not the post's author (`likeNotification`: `notifiedUserIds = user.followers`) | "Rohit liked **your** post" would be false. You get "Rohit liked a post", and the post may be anyone's. Liking a **comment** stores the comment's id in `post`, so `post` comes back `null` |
  | `COMMENT_TYPE` | The post's author (correct). It also writes junk records keyed by comment ids, which no real user reads | No `comment` id is stored, so the quoted comment bubble has no text to show |
  | `FOLLOWER_TYPE` | **Never created.** `POST /follow` adds no notification | The Follows tab would always be empty, and "Follow back" would never appear |
  | `POST_TYPE` | The poster's followers | Not in the mockup. "Rohit posted" with a snippet |

  **Proposal (Part A rule: nothing the server can't back is shown):**
  - Each row says only what is true: "**Rohit** liked a post", "**Rohit** commented on your post", "**Rohit** posted", "**Rohit** started following you".
  - The like, comment and post rows show the post's text (2 lines) and its image as a thumbnail, as on the mockup's like row. The comment row has no quoted bubble.
  - The follow row is built, with "Follow back", although the server sends none yet. The client has to handle every value in the enum anyway, it is one branch, and it lights up with no UI change once B11 creates them.
  - **Tabs: All · Likes · Comments.** Follows is hidden until B11 sends follow notifications. Post rows appear only under All.
  - **B11 gets an "Owed by Phase 7" list:** a like notifies the post's (or comment's) author, never yourself. A follow creates `FOLLOWER_TYPE` (not on unfollow). A comment stores its `comment` id and notifies by user id, never by comment id. Liking a comment stores the post's id plus the comment's id. With those, Phase 11 adds the Follows tab, the quoted bubble and "liked your post".
- **Q2 · Response shape and order.**
  - `GET /notification` answers `{ success, notifications: { notifications: [...] } }`, or `notifications: null` when you've never had one. `null` shows "No notifications yet".
  - **The server's sort does nothing:** it compares `createdAt`, but the field is `created_at`, so the list arrives oldest first. The client sorts newest first by `created_at`. Fixing the server sort is added to B11.
  - Each row has `user` (populated, password removed) and `post` (populated or `null`). A row with a `null` post (deleted, or a comment like) shows no snippet and is not a link.
- **Q3 · The route becomes `/notifications`.** ✅ *Decided 2026-12-06, no redirect.* Today it is `/:userId/notifications`, but the server reads the user from the token, so the id in the URL is never used (`/anyone/notifications` shows *your* notifications). The 🔔 and the sidebar link change with it. No redirect from the old path: it holds a database id, so nobody has it bookmarked. Side effect, as with `/search`: a user whose username is `notifications` can't be reached at `/notifications`.
- **Q4 · Where a row goes.**
  - Like, comment and post rows open the post page. The old code built the link from the *actor's* username, which is wrong for a comment on your own post. `PostDetail` reads only `:id`, so the link uses the post's author when it is known (comment rows: you). Like and post rows have only the author's id, so they use the actor's username, which the page ignores anyway.
  - Follow rows open the follower's profile.
  - The actor's name links to their profile, as `AuthorLine` does.
- **Q5 · "Follow back".** `FollowButton` moves from `features/profile/` to `components/FollowButton/` as planned, and gains an optional `label` ("Follow back" instead of "Follow"). It keeps the Phase 6 behaviour (optimistic, undone with a toast on failure). Once you follow, it reads "Following".
- **Q6 · Layout.**
  - **Mobile keeps the shell** (header with 🔔, and the bottom nav), as on the profile. A level-1 "Notifications" heading tops the page. No Back: it's a top-level destination, like Profile. The mockup's ⚙ is skipped, because settings live on your profile (Phase 6 Q8).
  - The 🔔 (mobile) and the sidebar's Notifications link show as the current page here.
  - Time is "1h" style, reusing `formatPostTime`. Since it's shared now, it moves from `features/post/` to `lib/`.
- **Q7 · Store.** A new `features/notifications/notificationsSlice.ts` replaces the old one, under the key `notifications` (was `notification`).
  - **Kept between visits** (Phase 6 CR3): the first visit shows the loader, later visits show the stored list at once and refresh quietly, and a failed refresh keeps the list with no error.
  - **Cleared on log out**, like `feed` and `profile`.
- **Q8 · No unread badge yet.** `POST /notification/read` is a stub that changes nothing, and `isRead` is never set. The badge stays deferred to B11 (Phase 2 Q2).
- **Q9 · ⚠️ Another data leak, for B0.** `GET /notification` populates each actor's full user document with only `password` removed: their `email`, `bookmarks`, `followers` and `following` lists go to whoever they notified. Added to B0's leak list. The new type reads only the fields it needs.
- **Q10 · Deletes:** `features/old/notification/`, and its route, store key and the `App.test` stub.

#### Phase 7 test scenarios (*approved 2026-12-06*)
- **Under test:** `features/notifications/Notifications.tsx` at `/notifications`, rendered through the real `App`.
- **Mocks:** our server, with `jest.spyOn(http, 'get' | 'post')`. Nothing of ours is mocked.
- **Data:** the logged-in user is Ankit (`u1`). Fixtures, deliberately out of order: Bob commented on Ankit's post `p1` (1h ago), Carol liked post `p2` with an image (2h), Dan posted `p3` (3h), Erin followed Ankit (4h, `FOLLOWER_TYPE`, which the server can't send yet).

**T35 · Notifications page (`/notifications`)**
| # | Given | When | Then |
|---|---|---|---|
| 1 | the four fixtures | opened | One `GET /notification`. Heading "Notifications". Rows newest first: "Bob commented on your post", "Carol liked a post", "Dan posted", "Erin started following you", each with its time ("1h"…) |
| 2 | — | — | Carol's row shows `p2`'s text and its image. Bob's row shows `p1`'s text and no quoted comment |
| 3 | `notifications: null` | opened | "No notifications yet" |
| 4 | the request is pending | — | A loading status inside `main` |
| 5 | the request fails | click "Try again" | An error with "Try again", which requests again |
| 6 | — | click Bob's row | It lands on the post page for `p1` |
| 7 | a like row whose `post` is `null` | opened | "… liked a post", with no snippet and no link to a post |
| 8 | — | click "Bob" | It lands on `/bob` |

**T36 · Filter tabs**
| # | Given | When | Then |
|---|---|---|---|
| 1 | — | opened | Tabs "All" (selected), "Likes", "Comments". No "Follows" tab |
| 2 | — | click "Likes" | Only Carol's row. No new request |
| 3 | — | click "Comments" | Only Bob's row |
| 4 | no comment notifications | click "Comments" | "No comments yet" |

**T37 · Follow row and "Follow back"**
| # | Given | When | Then |
|---|---|---|---|
| 1 | not following Erin | — | Erin's row has a "Follow back" button |
| 2 | — | click "Follow back" | It reads "Following" (`aria-pressed="true"`), and `POST /follow` with `{ followId: <Erin's id> }` |
| 3 | the request fails | click "Follow back" | It reads "Follow back" again, and a toast says "Couldn't follow @erin" |
| 4 | already following Erin | — | The button reads "Following" |
| 5 | — | click Erin's row (not the button) | It lands on `/erin` |

**T38 · Keep and refresh, added to `keepAndRefresh.test.tsx`**
| # | Given | When | Then |
|---|---|---|---|
| 1 | notifications loaded, then `/` opened | come back | The rows show at once with no "Loading", `GET /notification` is called again, and a new row from its answer appears first |
| 2 | the same | come back, the refresh fails | The rows stay, with no error and no "Try again" |
| 3 | notifications loaded | log out | `notifications` is back to its initial state |

**T39 · `notificationsSlice`**
| # | Then |
|---|---|
| 1 | `fetchNotifications` pending → loading. Fulfilled → the list, newest first by `created_at`. `notifications: null` → `[]`. Rejected, or `success: false` → error |
| 2 | Pending while it already has a list → stays `success` (quiet refresh). A failed quiet refresh keeps the list and stays `success` |
| 3 | `userClickedLogOut` → the initial state |

**Shell, changed:**
- T9.4 / T10.1: the 🔔 and the sidebar's Notifications link go to `/notifications`.
- T9 added: 375px, on `/notifications`, the 🔔 is the current page (`aria-current="page"`).
- T10 added: 1280px, on `/notifications`, the sidebar's Notifications link is the current page.

**Updated existing tests:**
- T3.1: the store key `notification` becomes `notifications`.
- `App.test.tsx`: the `/u1/notifications` stub row becomes the real page at `/notifications`.
- `Profile.test.tsx` T28 keeps passing with `FollowButton` moved.
- `formatPostTime.test.ts` moves with it to `lib/`.
- T5.5 (every private path renders): `/:userId/notifications` becomes `/notifications`.

#### Phase 7 build notes (2026-12-06)
- **Files:** `features/notifications/` holds `Notifications.tsx` (page), `NotificationTabs.tsx` (All · Likes · Comments, filtered on the client, `isLazy`), `NotificationRow.tsx`, `notificationsSlice.ts`, `api.ts` and `hooks/useNotifications.ts`. The type is `types/notification.ts`.
- **Row links:** each row is a Chakra `LinkBox`. A `LinkOverlay` on the post text makes the whole row open the post; on a follow row the overlay is the sentence and opens the follower's profile. The actor's name (a separate link) and "Follow back" sit above the overlay.
- **Moved:** `FollowButton` to `components/FollowButton/` (new `label` and `size` props). `useFollow` now takes any `{ _id, username }`, not only a profile. `formatPostTime` (and its test) to `lib/`.
- **Deleted:** `features/old/notification/`, the `notification` store key and the `/:userId/notifications` route.
- **Tests caught two false passes while red:** `/notifications` matched `/:username`, so the profile loader satisfied T35.4 and the `App.test` row. Both now also check the request made.

**Not covered by tests, checked manually:**
- the row layout, thumbnail and "Follow back" pill at mobile, tablet and desktop widths
- light and dark mode
- the mockup's per-type icons (red heart on likes) are not built; every row shows the actor's avatar

#### Phase 7 change requests (*approved 2026-12-06*)
- **CR1 · The notifications page drops the shell's top bar** (requested 2026-12-06, after a browser check). This reverses Q6's "mobile keeps the shell".
  - **Mobile:** no app header (logo, 🔔, avatar). The bottom nav stays, as in the mockup's Notifications screen. The page's own "Notifications" heading becomes the top bar and is sticky.
  - **Desktop:** the "Find your friends" search bar shows **only on the feed (`/`)**, on every other page it is gone (decided 2026-12-06). The sidebar stays. Phase 8 puts search in the right rail.
  - **Why it's safe here:** Phase 6 Q9 kept the header on the profile because removing it also removes the 🔔. On this page the 🔔 would only link to the page you're on.
  - **How:** a new `NO_HEADER_PATHS = ['/notifications']` list beside `FULL_SCREEN_PATHS`. `MobileLayout` hides the header for both lists and the bottom nav only for `FULL_SCREEN_PATHS`. `DesktopLayout` shows the search bar only when the path is `/`.

**T40 · Notifications without the top bar**
| # | Given | When | Then |
|---|---|---|---|
| 1 | 375px | open `/notifications` | No logo header (`banner`). The bottom nav is shown |
| 2 | 375px | open `/` | The logo header is shown (unchanged) |
| 3 | 1280px | open `/notifications`, `/ankit`, `/virat/status/p1` | No "Find your friends" search box. The sidebar is shown |
| 4 | 1280px | open `/` | The search box is shown (unchanged) |

- **CR2 · Back is a chevron (`<`), not an arrow (`←`)** (decided 2026-12-06). `ScreenHeader` uses `FiChevronLeft` instead of `FiArrowLeft`; its label stays "Back". The old screens under `features/old/user/` keep their arrow until Phase 8 rebuilds them on `ScreenHeader`. Not covered by tests (the icon has no accessible difference), checked manually.

**Built (2026-12-06):** `NO_HEADER_PATHS` in `layouts/AppShell/constants.ts`, the search bar check in `DesktopLayout` is `pathname === '/'`, the notifications heading is a sticky 56px bar, and `ScreenHeader` uses `FiChevronLeft`.

**Replaced:** the T9 test "on `/notifications` the bell is the current page" (there is no bell on that page any more). The sidebar's Notifications link still shows as the current page (T10).

### Phase 8 — Find Friends and Search
Branch: `feature/redesign-08-search-friends`
- Find Friends: list with Follow pills and a subtitle.
- Search: pill input with a clear ✕. Users only; the Posts tab is added in Phase 13.
- Desktop right rail: "Suggested for you" restyled, with "See all".
- **Delete:** `features/old/user/`, the rest of `features/old/utils/`, the old barrels and CSS.
- **Exit:** the only thing left in `features/old/` is `auth/`.

#### Phase 8 decisions carried in from Phase 7 (*decided 2026-12-06*)
- **Search UX differs by width.** Today typing in the feed's top search box navigates to `/search`, which renders a *different* input, so the cursor is lost mid-word.
  - **Desktop: a typeahead dropdown under the search box.** Typing stays on the current page; matching people appear in a list, and clicking a row (or Enter on the highlighted row) opens that profile. The last row is always **"Search for '<text>'"**, which opens `/search` with the text (the full results, and Phase 13's Posts tab).
  - **Mobile: the full `/search` page**, reached from the bottom nav's Search tab. The bottom nav stays visible and there is **no app header** (`/search` joins `NO_HEADER_PATHS`, Phase 7 CR1). The search input is the page's top bar.
  - **The dropdown is built in-house, no new dependency** (no `downshift` or similar). It must follow the ARIA combobox pattern: `role="combobox"` on the input with `aria-expanded` and `aria-controls`, `role="listbox"` / `role="option"` rows, `aria-activedescendant` for the highlighted row; ↑/↓ move, Enter opens, Escape closes and keeps the text, a click outside closes.
- **Still to settle when Phase 8 starts:**
  - Read `POST /user/searchedUser` on `backend`: how it matches, whether it limits results, and what user fields it returns (likely the same over-sharing as Phase 6 Q11 / Phase 7 Q9; add to B0 if so).
  - Debounce about 300ms instead of the old 1000ms, and drop out-of-order answers (a slow reply for "vi" must not replace the results for "virat").
  - How many rows the dropdown shows (proposal: 5, then the "Search for" row).
  - Where the desktop box lives: today only on `/` (Phase 7 CR1); the right rail planned above may move it.

#### Phase 8 open questions (*decided 2026-12-06*)
What the server does today was read on `backend` (`routes/user.route.js`, `follow.route.js`, `followers.route.js`, `following.route.js`, `models/user.model.js`, `index.js`).

- **Q1 · ⚠️ The server's people endpoints are unsafe. All fixes go to B0; Phase 8 ships against today's server.**
  | Endpoint | Problem |
  |---|---|
  | `POST /user/searchedUser` | The text goes straight into `$regex`, unescaped. `(` makes Mongo throw inside an `async` handler with no `try`, so the request **never answers**. A crafted pattern can also tie up the database (ReDoS). `.` matches everyone. It matches `firstname`, `lastname`, `username` or `fullname`, case-insensitive, **with no limit**, and includes you. Each user comes back whole except `password`: `email`, `bookmarks`, `followers`, `following` |
  | `GET /follow` (suggestions) | **Every** user you don't follow, with no limit and no order, sent whole except `password` |
  | `GET /follower/:username`, `GET /following/:username` | `populate('followers' / 'following')` with no field selection, so **each listed user's bcrypt `password` hash** goes to any logged-in user, along with their email. Only the profile owner's own password is removed. Same class as Phase 6 Q11, but worse |

  - **B0 gets:** escape the search text, cap results (about 20), exclude yourself, select public fields only (`_id`, `username`, `fullname`, `firstname`, `lastname`, `bio`) on all four endpoints, and `select('-password -email -bookmarks')` on both populates.
  - **The client escapes regex characters before sending** (`vi.rat` searches for the literal text). That fixes the hang and "`.` matches everyone" for our users today. It is **not** a security fix, because any client can skip it. B0 removes the client escape when the server escapes, or names get double-escaped.
  - The new types list only public fields.
- **Q2 · Desktop search box.** ✅ *Decided:* **it stays where it is today, centred above the feed, on `/` only** (Phase 7 CR1 unchanged). There's no search box on other desktop pages.
  - **Restyled to the mockup's desktop bar:** a softly rounded rectangle (not a pill), light blue-grey fill, no border, 🔍 on the left. The `/search` page's input uses the same style (one shared `SearchInput`, with a clear ✕ when there's text).
  - **Placeholder: "Search people"**, not the mockup's "Search for players, teams or #hashtags…". Only people are searchable until Phase 13, which changes the text.
- **Q3 · Right rail.** ✅ *Decided: keep it.* At **1200px** and wider (*changed from 992px while writing the tests:* at 992px a 260px sidebar plus a 320px rail leave posts about 410px, and jsdom's default 1024px width would have put a hidden request in every existing test), a right rail shows **"Suggested for you"**: the first 3 people from `GET /follow`, each with a Follow pill, then **"See all"** to `/discoverpeople`. There's no search box in it (Q2). It's hidden on `/discoverpeople`, and left out if there's no one to suggest or the request fails. From 768px to 1199px there's no rail. The mockup's Live Match and Trending cards come in Phases 15 and 13.
- **Q4 · Search results show no Follow button; no list shows the `@`.** ✅ *Decided:* on desktop and mobile, a search result is avatar, name and username ("Virat · vk18"), and opens the profile; you follow from there. This covers the dropdown and the `/search` page. **No screen shows the `@` any more** (decided 2026-12-06): every person list in this phase, plus the screens already shipped, see CR1 below. Lists other than search keep the Follow pill.
- **Q5 · Desktop dropdown** (ARIA combobox, decided in Phase 7):
  - Opens once the trimmed text is non-empty. Debounced **300ms**. An answer for older text is dropped.
  - **Up to 5 people**, then **"Search for '<text>'"**, which opens `/search?q=<text>`. With no matches: "No people found", and the "Search for" row stays.
  - Opening a profile (click or Enter) navigates away, which also removes the box (it lives only on `/`). Enter with no row highlighted acts as "Search for".
  - While a request is in flight, the last results stay (no loader inside a dropdown).
- **Q6 · `/search` page** (mockup screen 7, without the Users / Posts tabs until Phase 13):
  - The `SearchInput` from Q2, focused on arrival. The clear ✕ clears and refocuses.
  - **The text lives in the URL, `?q=`**, updated with `replace` so typing adds no history entries. That's how "Search for '<text>'" hands the text over, and refresh or Back keep it.
  - **Results:** every match, as in Q4. Same 300ms debounce and stale-answer rule.
  - **Empty text:** "Search for people by name or username", and a **"Find friends"** link to `/discoverpeople`. **No matches:** "No people match '<text>'". **Failure:** an error with "Try again".
  - **Mobile:** no app header (`/search` joins `NO_HEADER_PATHS`), so the input is the top bar. The bottom nav shows Search as current. No Back.
- **Q7 · Find Friends, `/discoverpeople`** (mockup screen 6). The path stays (the feed's empty state links to it).
  - **Mobile:** no app header, the `ScreenHeader` is the top bar, and the bottom nav stays (as on mockup screen 6). `/discoverpeople` joins `NO_HEADER_PATHS`.
  - `ScreenHeader` titled **"Find Friends"**, with a 🔍 action that opens `/search`. Subtitle: "Discover cricket lovers to follow".
  - Rows from `GET /follow`, each with a Follow pill. ✅ *Decided:* **after you follow someone, their row stays** and the pill reads "Following", so a mis-tap can be undone. The old screen removed the row at once.
  - Empty: "You're following everyone". Loading, and an error with "Try again".
- **Q8 · Followers / Following.** ✅ *Decided:* rebuilt, and the paths drop the `@`.
  - `/:username/followers` and `/:username/following`; `FollowCounts` links change to match. No redirect from `/@name/…`.
  - **Mobile:** no app header, as on Find Friends (`/:username/followers` and `/:username/following` join `NO_HEADER_PATHS`).
  - `ScreenHeader` titled with the person's full name. Two tabs, **Followers · Following**, which are links (each list has its own URL).
  - Rows with a Follow pill (none on your own row). Empty: "No followers yet" / "Not following anyone yet". Unknown user (`success: false`): "This account doesn't exist".
- **Q9 · One shared `components/UserRow/`:** avatar, name and username (no `@`); the whole row opens the profile (`LinkBox`, as in Phase 7). An optional Follow pill sits above the overlay, and is never shown on your own row. Used by Find Friends, the rail and the follow lists. `/search` results use it without the pill. Dropdown options have their own row (an `option` can't hold a link).
- **Q10 · No Redux.** ✅ *Decided:* search results, suggestions and follow lists live in local state, fetched by a hook on each visit. The `user`, `followers` and `following` store keys are deleted. `lodash` is removed from `package.json` if the old `SearchBox` was its last user (the debounce becomes a `setTimeout` in an effect).
- **Q11 · Exit line.** ✅ *Decided:* `Error.jsx` moves into `old/auth/` (only auth uses it), and the rest of `old/utils/` is deleted. **Exit: `features/old/` holds only `auth/`, `theme-context/` and `index.js`.** All three go in Phase 16.
- **Q12 · Deletes:** `features/old/user/` (all of it), `old/utils/UserAvatar.jsx`, `UserName.jsx`, `index.js`, `layouts/AppShell/desktop/TopSearchBar.tsx` (replaced by the new box), the store keys from Q10, and the `App.test` stubs for these four pages.

#### Phase 8 test scenarios (*approved 2026-12-06*)
- **Under test:** the real `App` at each path, at 375px (mobile), 900px (tablet) and 1280px (desktop).
- **Mocks:** our server, with `jest.spyOn(http, 'get' | 'post')`. Nothing of ours is mocked. Fake timers for the debounce.
- **Data:** the logged-in user is Ankit (`u1`), following Bob. People: Virat (`vk18`), Virat Fan Club (`virat_fanclub`), Bob, Carol, Dan.

**T41 · Desktop search dropdown (on `/`)**
| # | Given | When | Then |
|---|---|---|---|
| 1 | 1280px and 900px | open `/` | A `combobox` "Search people", `aria-expanded="false"` |
| 2 | 1280px | open `/ankit`, `/notifications` | No search box (T40.3 unchanged) |
| 3 | — | type "virat", 299ms | No request yet |
| 4 | — | type "virat", 300ms | One `POST /user/searchedUser` `{ searchedText: 'virat' }`. A `listbox` (`aria-expanded="true"`, `aria-controls` points to it) with options "Virat vk18", "Virat Fan Club virat_fanclub", "Search for 'virat'" |
| 5 | results shown | — | No option contains "@", and the list has no buttons |
| 6 | the server returns 8 people | — | 5 people options, then "Search for 'virat'" |
| 7 | — | type "v", wait, then "vi", wait; "v" answers last | The list shows the "vi" results |
| 8 | results shown | ↓ twice | The second option is highlighted (`aria-activedescendant` = its id, `aria-selected="true"`). ↑ moves back |
| 9 | the first option highlighted | Enter | It lands on `/vk18` |
| 10 | results shown | click "Virat Fan Club" | It lands on `/virat_fanclub` |
| 11 | results shown | click "Search for 'virat'", or Enter with nothing highlighted | It lands on `/search?q=virat` |
| 12 | results shown | Escape | The list closes and the box still says "virat" |
| 13 | results shown | click outside | The list closes |
| 14 | the server returns `[]` | — | "No people found", and "Search for 'zzz'" |
| 15 | — | type "   " | No request, no list |
| 16 | — | type "vi.rat(" | It sends `searchedText: 'vi\\.rat\\('` |
| 17 | text typed | click "Clear search" | The box is empty and the list closed |

**T42 · Search page (`/search`)**
| # | Given | When | Then |
|---|---|---|---|
| 1 | 375px | open `/search` | No app header (`banner`). The bottom nav's Search link is the current page. The search box is focused |
| 2 | — | open `/search` | "Search for people by name or username", and a "Find friends" link to `/discoverpeople`. No request |
| 3 | — | type "virat", 300ms | One request. Rows "Virat vk18" and "Virat Fan Club virat_fanclub". The URL is `/search?q=virat` |
| 4 | results shown | — | No row has a Follow button, and no "@" is shown |
| 5 | — | open `/search?q=virat` | The box says "virat" and the results load |
| 6 | text typed | click "Clear search" | The box is empty and focused, the results and the clear button are gone, the URL is `/search` |
| 7 | the server returns `[]` | — | "No people match 'zzz'" |
| 8 | the request fails | click "Try again" | An error with "Try again", which requests again |
| 9 | — | click Virat's row | It lands on `/vk18` |
| 10 | — | "v", "vi" with out-of-order answers (as T41.7) | The rows are the "vi" results |
| 11 | — | type a letter at a time | One history entry: Back leaves `/search` |

**T43 · Right rail "Suggested for you"**
| # | Given | When | Then |
|---|---|---|---|
| 1 | 1280px | open `/`, `/ankit`, `/notifications` | A complementary region with "Suggested for you" |
| 2 | `GET /follow` → 5 people | — | Exactly 3 rows ("Carol carol" …), no "@", each with "Follow", then "See all" linking to `/discoverpeople` |
| 3 | — | click "Follow" on Carol | It reads "Following", `POST /follow` `{ followId: <Carol> }`, and her row stays |
| 4 | `GET /follow` fails, or → `[]` | — | No "Suggested for you", no error |
| 5 | 1280px | open `/discoverpeople` | No "Suggested for you" in the rail |
| 6 | 1100px | open `/` | No rail, and no `GET /follow` |

**T44 · Find Friends (`/discoverpeople`)**
| # | Given | When | Then |
|---|---|---|---|
| 1 | 375px | opened | One `GET /follow`. No app header. Heading "Find Friends", text "Discover cricket lovers to follow", a row per person (username without "@") with "Follow" |
| 2 | — | click the header's "Search" | It lands on `/search` |
| 3 | — | click "Follow" on Carol | It reads "Following", `POST /follow`, and the row stays |
| 4 | the follow fails | click "Follow" | It reads "Follow" again, and a toast says "Couldn't follow carol" |
| 5 | → `[]` | opened | "You're following everyone" |
| 6 | pending, then fails | — | A loading status, then an error with "Try again", which requests again |

**T45 · Followers and Following (`/:username/followers`, `/:username/following`)**
| # | Given | When | Then |
|---|---|---|---|
| 1 | 375px | open `/virat/followers` | One `GET /follower/virat`. No app header. Heading "Virat Kohli". The "Followers" tab is selected. A row per follower (username without "@") |
| 2 | — | click the "Following" tab | It lands on `/virat/following`, `GET /following/virat`, and the "Following" tab is selected |
| 3 | Ankit and Bob are in the list | — | Ankit's row has no Follow button. Bob's reads "Following" |
| 4 | no followers | — | "No followers yet" (and "Not following anyone yet" on Following) |
| 5 | → `success: false` | — | "This account doesn't exist" |
| 6 | pending, then fails | — | A loading status, then an error with "Try again" |
| 7 | on a profile | click "N Followers" / "N Following" | It lands on `/<username>/followers` / `/following` (no `@`) |

**Updated existing tests:**
- `AppShell.test.tsx`: T40.3 / T40.4 find the box as the combobox "Search people" instead of "Find your friends". "Typing in the top search bar opens `/search`" is deleted (T41 replaces it). T40.1 gains `/search`, `/discoverpeople`, `/ankit/followers` and `/ankit/following` as no-header paths. The shell tests hold every `GET` (the rail asks for suggestions).
- `App.test.tsx`: the stub rows for `/search`, `/discoverpeople`, `/ankit/followers`, `/ankit/following` become real pages, each also checked by the request it makes (the Phase 7 false-pass lesson). T5.5 keeps every path.
- `store.test.tsx` (T3.1): the keys `user`, `followers`, `following` are gone.
- `Profile.test.tsx`: the follow-count links lose the `@`.

#### Phase 8 change requests (*approved 2026-12-06*)
- **CR1 · No `@` before usernames anywhere.** Usernames show bare ("rohit_fan"), including on screens already shipped:
  - `AuthorLine` (post cards, post detail, comments): "rohit_fan · 3h".
  - `ProfileHeader`: the username under the name.
  - `SidebarAccount`: the username under your name.
  - Follow failure toasts (`useFollow`): "Couldn't follow carol".
  - Not covered: typed text that happens to contain `@` (a post body) is left as written.
- **Updated tests for CR1:** `PostCard.test` (`@virat` → `virat`), `PostDetail.test` (`@virat`), `CommentRow.test` (`@rohit`), `Profile.test` (header `@ankit`; toast "Couldn't follow bob"), `Notifications.test` T37.3 (toast "Couldn't follow erin").

- **CR2 · Back over the profile cover** (requested 2026-12-06). Opened from the bottom nav or the sidebar, a profile is a top-level page and has no Back. Opened any other way (a post, search, a follow list, a typed URL), a round dark Back sits over the banner's top-left corner. It goes back, or home when there's no previous page (the same rule as `ScreenHeader`, now in `lib/useGoBack.ts`). How: nav links pass `FROM_NAV_STATE` as router state, and switching profile tabs keeps it.
- **CR3 · Profile stays the current nav item on your own profile pages** (requested 2026-12-06). Before, only `/<you>` lit it. Now `/<you>/followers` and `/following` do too, and on mobile (no Bookmarks item) `/<you>/bookmarks` as well. On desktop the bookmarks page lights only Bookmarks, so there's one current item. How: `NavItem.alsoCurrentOn`, read by `layouts/AppShell/useNavLink.ts`.
- **CR4 · The dropdown has no padding above its first row or below its last** (requested 2026-12-06). The highlighted row now touches the rounded edge, which is clipped (`overflow: hidden`). Checked manually.
- **CR5 · No mobile app header on profile pages** (requested 2026-12-07). This reverses Phase 6 Q9's "mobile shell kept". The cover is now the top of the page, as in mockup screens 4 and 5, with CR2's Back over it. The bottom nav stays. Accepted cost: on a profile there's no 🔔, so Notifications is two taps away (Home, then 🔔). Moving Notifications into the bottom nav would mean revisiting D1. How: `/:username` and `/:username/bookmarks` join `NO_HEADER_PATHS`. T9.9 ("the mobile header has no Settings") now renders on `/`.

**T46 · Back on the profile cover** (`ProfileNavigation.test.tsx`)
| # | Given | When | Then |
|---|---|---|---|
| 1 | 375px and 1280px | open `/bob` directly | A "Back" button |
| 2 | — | open `/ankit` directly | A "Back" button |
| 3 | 375px, on `/` | click the bottom nav's Profile | No "Back" |
| 4 | 1280px, on `/` | click the sidebar's Profile | No "Back" |
| 5 | `/bob` is the first page | click "Back" | It lands on `/` |

**T47 · Profile nav item on your own profile**
| # | Given | Then |
|---|---|---|
| 1 | 375px on `/ankit`, `/ankit/bookmarks`, `/ankit/followers`, `/ankit/following` | The bottom nav's Profile is the current page |
| 2 | 1280px on `/ankit`, `/ankit/followers`, `/ankit/following` | The sidebar's Profile is the current page |
| 3 | 1280px on `/ankit/bookmarks` | Only Bookmarks is current |
| 4 | `/bob`, `/bob/followers` | Profile is not current |

**T48 · No app header on profile pages (mobile)**
| # | Given | Then |
|---|---|---|
| 1 | 375px on `/ankit`, `/ankit/bookmarks`, `/bob` | No app header (`banner`). The bottom nav is shown |
| 2 | 375px on `/` | The app header is shown (unchanged) |

#### Phase 8 build notes (2026-12-06)
- **Files:** `features/users/` holds `SearchBox.tsx` (desktop combobox) with `SearchOption.tsx` and `PersonLabel.tsx`, `SearchPage.tsx`, `FindFriends.tsx`, `FollowList.tsx` with `FollowTabs.tsx`, `SuggestedForYou.tsx`, `PeopleList.tsx`, `EmptyText.tsx`, `api.ts`, and `hooks/` (`useUserSearch`, `useSuggestions`, `useFollowList`). Shared: `components/SearchInput/`, `components/UserRow/`, `lib/useLoad.ts` (fetch on mount, retry, drop stale answers). Shell: `desktop/RightRail.tsx`; `TopSearchBar` now wraps the new `SearchBox`; `useBreakpoint` gains `isWide` (≥1200px).
- **Store:** the `user`, `followers` and `following` keys are gone. Nothing new is stored.
- **Deleted:** `features/old/user/`, `old/utils/` (`Error.jsx` moved to `old/auth/`), and `lodash` from `package.json`.
- **Exit met:** `features/old/` holds only `auth/`, `theme-context/` and `index.js`.
- **Tests:** three assertions were over-specific and were loosened. The avatar initials are part of a row's text, and on desktop the rail's `GET /follow` also shows up in T35.4's call list. Mutation checks: turning off the stale-answer guard fails T41.7 and T42.10, and dropping the regex escape fails T41.16.
- **Build:** `npm run build` needs `NODE_OPTIONS=--openssl-legacy-provider` on Node 22 (react-scripts 4 uses webpack 4). This was already the case before Phase 8.

**Not covered by tests, check in the browser:**
- the search box style against the mockup, the dropdown's look and its position over the feed
- the rail at 1200px and wider, and its absence from 768px to 1199px
- the Followers · Following tabs, and every screen in dark mode

---

### Phase 9 — Background image
Branch: `feature/redesign-09-background`
- Apply the background artwork once it is shared. Use the same approach as `AuthLayout.jsx`: responsive positioning and a gradient fill for tall screens.
- Provide a dark-mode variant or overlay (D4).
- Check text contrast against WCAG AA on top of the artwork.
- Self-host the images in `public/` and compress them (WebP/AVIF).
- Runs after phases 1–8 are all ✅ Done, and needs the artwork to be shared first.

#### Phase 9 findings (2026-12-08)
- **Artwork:** `bg_desktop.png` (1536×1024, 853 KB) and `bg_mobile.png` (737×1024, 415 KB). Pale blue waves across the top third, fading to near-white. As WebP at q80: **8.9 KB** and **4.0 KB**.
- **Contrast (WCAG AA = 4.5:1 for body text), on the darkest artwork pixel (desktop `#A6D3FC`, mobile `#C1DFFD`):**

  | Token | On white | On desktop art | On mobile art |
  |---|---|---|---|
  | `text.primary` `#0F1419` | 18.1 | 11.8 ✅ | 13.4 ✅ |
  | `text.secondary` `#5B6B7B` | 5.4 | **3.5 ❌** | **4.0 ❌** |
  | `accent` `#1D8CF0` (links) | **3.5 ❌** (already) | **~1.9 ❌** | **~2.2 ❌** |
  | `like` `#E5385E` | 4.3 | **2.6 ❌** | **3.0 ❌** |

  So text cannot sit straight on the waves. The `accent` failure on white is not new; links have failed AA for small text since Phase 1.
- **Every sticky bar paints opaque `bg.canvas`:** the mobile header, bottom nav, desktop search bar, `ScreenHeader`, the Notifications and `/search` bars, and `CommentInput`. Over artwork they cut white stripes, and the mobile header sits exactly on the waves.
- **Dark mode:** this is light artwork. A dark overlay strong enough for dark-mode text leaves the waves almost invisible: a grey wash, not a design.

#### Phase 9 open questions (*all decided 2026-12-08*)
| # | Question | Proposal |
|---|---|---|
| Q1 | Where does text sit? | *Decided 2026-12-08 (owner, from the Showcase mockup; 24px gap and the mobile proposal confirmed).* **Text never sits on the artwork.** Desktop: the sidebar is solid `#F2F6FF` with a `#E5EDFA` right border (tokens `bg.sidebar`, `border.sidebar`; dark mode falls back to `bg.canvas`, `border.subtle`). Right of the sidebar: **the feed (`/`) stays plain white, no artwork.** **Every other page** shows the artwork, with the page drawn as a **white panel** (`bg.canvas`, `borderRadius="card"`, 24px gap from the top, right and bottom edges) so the waves show above and beside it, as in the Showcase's Create a Post. The rail's card keeps its own surface. **Mobile (proposed):** the feed stays white; on other pages the page's own top bar (`ScreenHeader`, the Notifications and `/search` bars) is transparent over the artwork and the content below it is white. The profile has no artwork (its cover is the top). |
| Q2 | Sticky bars | *Superseded by Q1:* with text on white panels, frosting a white bar over white content changes nothing. **Bars stay opaque inside panels; on mobile the top bars of non-feed pages become transparent (Q1).** |
| Q3 | Dark mode (D4 says "variant or overlay") | ✅ *Decided: D4 is amended for Phase 9.* **No image in dark mode for now; plain `bg.canvas` dark.** An overlay only produces grey (see findings). Record a "dark artwork" request for the designer; when it arrives, it slots into the same layer. *This departs from D4's wording, so it needs your OK.* |
| Q4 | Does the art scroll with the page? | ✅ *Decided.* **No, it stays fixed.** A `position: fixed` layer behind the shell, not `background-attachment: fixed` (iOS Safari ignores that). |
| Q5 | Fit on tall or wide screens | ✅ *Decided.* **Width-fit and anchored to the top**; below the image, the colour sampled from its bottom row fills the rest (the same trick as `AuthLayout`'s `MOBILE_BOTTOM_FILL`). Mobile art below 768px, desktop art from 768px (`isDesktop`). |
| Q6 | Formats and files | ✅ *Decided: the owner exported them.* `public/bg_desktop.webp` (1536×1024, 15 KB) and `public/bg_mobile.webp` (737×1024, 6.7 KB) are **tracked**. The source PNGs stay untracked. No AVIF. |
| Q7 | Scope | ✅ *Decided.* **Logged-in app shell only**, including mobile full-screen pages (compose, post detail). The auth pages keep their own artwork. |
| Q8 | `accent` links fail AA on plain white (3.5:1) | ✅ *Decided: later.* Recorded as a follow-up, not in Phase 9. |

#### Phase 9 test scenarios (*approved 2026-12-08*; written in `layouts/AppShell/AppBackground.test.tsx` and `theme/contrast.test.ts`)
Panel gap: **24px** (owner). Mobile: as proposed in Q1. Q8 (link contrast): **later**, see follow-ups.

**How the artwork is drawn** (found while writing the tests):
- **Desktop:** a fixed, decorative `<img alt="" aria-hidden>` (width-fit, top-anchored) on a `#FCFCFE` fill, the colour of the artwork's bottom row. The sidebar and the white panel sit on top of it.
- **Mobile:** **no fixed layer.** A transparent sticky bar would let the white content scroll visibly underneath it. Instead, each non-feed top bar **paints the artwork itself** (`bg_mobile.webp`, `100vw auto`, anchored to the top). The bar is always at the top of the viewport, so it shows the same slice the layer would.

T49 — App background (the real `App`; every request stays pending)
1. At 1280px, `/notifications`, `/ankit`, `/discoverpeople`, `/compose/tweet` and `/search` show `bg_desktop.webp`, and `main` is a panel (`borderRadius` `card`).
2. At 1280px, the feed shows no artwork and is not a panel.
3. At 375px, `/notifications`, `/discoverpeople` and `/ankit/followers` show only `bg_mobile.webp`, painted by the element holding the page's h1. 3b: on `/search` it is behind the search box and not behind the results.
4. At 375px, the feed and `/ankit` show no artwork.
5. The desktop `<img>` has `alt=""` and `aria-hidden="true"`, no `tabindex`, and no `img` role.
6. `/login` (logged out) shows no app artwork.
7. In dark mode, `/notifications` at 1280px and at 375px shows no artwork.
8. The tokens: `bg.sidebar` is `#F2F6FF`, with `bg.canvas` in dark mode; `border.sidebar` is `#E5EDFA`, with `border.subtle` in dark mode. *(jsdom drops `var()` colours, so the sidebar actually using them is a browser check.)*

T50 — Contrast (pure functions)
1. `text.primary` reaches ≥ 4.5:1 on the darkest pixel of `bg_desktop.webp` (`#AFD3F4`) and of `bg_mobile.webp` (`#C5DEF8`). Plus a check that the formula matches the WCAG reference values. *Passes today (11.9 and 13.4); it guards future token changes.*

**Failing before the build:** T49.1, .3, .3b, .5 and .8 (11 cases). T49.2, .4, .6 and .7 pass already: they guard against the artwork spreading.

#### Phase 9 change request (*owner, 2026-12-10, after seeing the build*)
- **CR1 · No artwork on desktop.**
  - The panel over the artwork "is not looking good", so the desktop artwork, the white panel and `AppBackground.tsx` are removed.
  - Right of the sidebar is plain `bg.canvas` again, as before Phase 9.
  - **The sidebar colour fills the whole left side:** on windows wider than the layout (1100/1320px), a `_before` strip in `bg.sidebar` runs from the sidebar to the window's left edge. Before, the empty margin showed a different background.
  - **Mobile is unchanged** (the top bars paint the waves).
  - `bg_desktop.webp` is now unused but stays in `public/` for a future design.
- **Tests:**
  - T49.1 is now: at 1280px, the feed, `/notifications`, `/ankit`, `/discoverpeople`, `/compose/tweet` and `/search` show no artwork and no panel. 5 cases failed before the change.
  - T49.2 is folded into .1.
  - T49.5 (the desktop `<img>` being decorative) is removed with the `<img>`.
  - The left strip is a pseudo-element, so jsdom can't see it: browser check.

- **CR2 · No artwork on mobile either** (*owner, 2026-12-10*).
  - The mobile top bars are plain `bg.canvas` again. `ScreenHeader`, `Notifications` and `SearchPage` are back to their `main` versions.
  - `lib/useArtwork.ts` is deleted.
  - **Phase 9 now ships no background image.** What remains: the sidebar's `bg.sidebar` / `border.sidebar` colours and the strip that runs them to the left edge (CR1).
  - Q1–Q7's artwork decisions are superseded; Q3's dark-artwork request to the designer is dropped.
- **Tests:**
  - `AppBackground.test.tsx` (T49) and `theme/contrast.test.ts` (T50) are deleted: they only guarded artwork that no longer exists, and a guard against code nobody writes is dead weight.
  - T49.8 (the sidebar tokens) moved to `theme/theme.test.tsx`.

#### Phase 9 build notes (2026-12-08, final after CR2 2026-12-10)
- **Tokens:** `bg.sidebar` (`#F2F6FF`, dark `#0B0F14`) and `border.sidebar` (`#E5EDFA`, dark `#2A313A`) in `theme/foundations.ts`.
- **`Sidebar`:** uses both tokens, plus a `_before` strip in `bg.sidebar` from the sidebar to the window's left edge.
- **Checks:** 339 tests pass; `tsc` and `eslint` are clean.
- **Browser check (owner):**
  - at 1440px and 2000px: the strip reaches the left edge with no seam, and there is no horizontal scrollbar
  - dark mode: the strip is the dark canvas
  - mobile looks as it did before Phase 9

**Follow-up (Q8, later):** the `accent` `#1D8CF0` is 3.5:1 on white, so small link text, the active tab and white-on-blue buttons fail AA. Fix: `brand.600` for text and buttons, theme-wide.

**Not covered by tests (browser check):** the panel's gap and corners against the mockup, the fixed layer while scrolling, the bottom fill seam on a 2000px-tall window, the gutters at 1440px and 2000px, and dark mode.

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

#### Phase 10 baseline (2026-12-10, `main` @ `2e4a383`)
`npm run build` (gzip):

| Chunk | Size |
|---|---|
| `2.*.chunk.js` (vendor) | 229.38 KB |
| `main.*.chunk.js` (our code) | 18.72 KB |
| `runtime-main.*.js` | 0.77 KB |
| CSS | 0.38 KB |
| **Total JS, loaded on every page incl. `/login`** | **248.9 KB** |

What the vendor chunk holds (minified, from the source map): `react-dom` 116 KB, `framer-motion` 74 KB (Chakra needs it), Chakra packages ~170 KB, **`emoji-picker-react` 160 KB (42 KB gzip)**, `axios` 14 KB, `react-icons` 12 KB.
Our code by folder (minified): profile 11 KB, post 11 KB, old auth 10 KB, users 7 KB, compose 6 KB, AppShell 4 KB, notifications 4 KB, feed 2 KB.

Lighthouse (DevTools, mobile preset, production build): *owner to run*. Record Performance, LCP, TBT and JS transferred for `/login` and `/`.

First run (owner, 2026-12-10, deployed `crictweet.netlify.app/`, logged in) — **not usable as the baseline**: it ran the *desktop* preset with Chrome extensions on. Performance 86, FCP 1.0 s, LCP 1.4 s (simulated), TBT 15 ms, CLS 0.145, app JS 242 KB transferred. The whole CLS (0.145) comes from an extension's injected `div#extension-root`, not the app; the app's own shifts total ~0.0003. Observed load was ~14 s because the `/user/login` CORS preflight took 10.4 s (backend cold start), which no front-end change fixes. Re-run in an Incognito window (no extensions), mobile preset.

#### Phase 10 CR1 · Sidebar stays put when a page has no right rail (*owner, 2026-12-10*)
- **Problem.** On wide desktop the shell's max width switched with the rail (1320px with it, 1100px without). The shell is centred, so on `/discoverpeople` (the only page that hides the rail) the sidebar jumped ~110px right. This is a jump between pages, so CLS does not measure it.
- **Fix.** `DesktopLayout` sets the max width from the screen size only (`isWide`), not the page. Without the rail, the page column takes its width.
- **Not covered by tests** (jsdom does not compute Chakra layout): check at ≥1200px that the sidebar doesn't move between `/` and `/discoverpeople`, in light and dark mode.

#### Phase 10 findings
- **Most of the JS is shared vendor code.** 92% of it is React, Chakra and framer-motion, which every page needs. Route splitting can only move our 18.7 KB, plus any Chakra parts used by just one page (modal, tabs, menu, popper).
- **The emoji picker is the one big win.** It is 42 KB gzip (17% of all JS). Every visitor downloads it, including on `/login`, but it is used only after a tap on 😊 in the composer.
- **Prediction for route splitting** (to be confirmed by measuring): `/login` saves ~10–15 KB, and the feed saves a few KB. The cost is one extra request the first time each page opens, plus a brief loader. Per the plan, keep it only if the numbers show a gain.
- **A failed chunk load blanks the whole app.** This happens after a deploy replaces old chunk files, or on a flaky network. A lazy import that rejects with no error boundary unmounts React. Lazy loading adds this risk, so it ships with a boundary.

#### Phase 10 test scenarios (*awaiting approval*)
Through the real `App` (`renderApp`). Only the server (`lib/http` / axios) and `emoji-picker-react` are faked.

T51 — Lazy routes
1. Logged in, each route renders its page: `/`, `/search`, `/discoverpeople`, `/compose/tweet`, `/notifications`, `/ankit`, `/ankit/status/p1`, `/ankit/followers`, `/ankit/following` and `/ankit/bookmarks`. Each one is checked by its own heading or landmark (found with `findBy`, since the chunk loads async).
2. Logged out, `/login`, `/signin` and `/signup` render their auth screens.
3. While a page's chunk loads (straight after the first render of `/compose/tweet`), the Loader (`role="status"`, "Loading") shows **inside the app shell**, and the nav is already visible. Then the composer replaces it.
4. While an auth screen's chunk loads, the full-screen Loader shows.

T52 — Chunk load failure (`ChunkErrorBoundary`)
1. A child that throws while rendering shows "Couldn't load this page" and a "Reload" button. Nothing else is unmounted: the app shell and nav remain.
2. "Reload" calls `window.location.reload` (the only way to fetch the new chunk names after a deploy).
3. Navigating to another route clears the error.

T53 — Emoji picker on demand
1. On `/compose/tweet`, "Add emoji" opens the picker (`findBy`). Picking an emoji still inserts it at the cursor (existing T-cases, switched to `findBy`).
2. While the picker chunk loads, a small spinner labelled "Loading emojis" shows where the picker will appear. It does not use the 240px Loader.

**Not covered by tests (build and browser check):** the chunk sizes themselves, that `emoji-picker-react` leaves the vendor chunk, and the Lighthouse numbers. These go in a before/after table.

**Existing tests touched:** tests that use `renderApp` and query straight after rendering switch their first query to `findBy`. No assertions change.

---

## Part B — New features (backend needed)

Every Part B feature is split into two phases (decided 2026-12-05):
1. **Backend phase `B<N>`** on the server (`backend` branch). It writes the API contract (routes, request and response shapes, errors) into this doc, builds the endpoints with tests, and is merged first.
2. **UI phase `<N>`** on `main`. It builds against that merged contract and starts only after `B<N>` is ✅ Done.

Every UI element hidden in Part A because it needs the server is listed in one of these phases.

### Phase B0 — Backend secrets cleanup (gate, *needs approval before anything runs*)
Branch: `fix/backend-00-secrets` (from `backend`)
- `server/.env` is committed and pushed on `backend`, and `.gitignore` does not list it. Treat every value in it as leaked.
- **First (owner, not code):** rotate every secret in it: DB credentials, JWT secret, any API keys. Rotating the JWT secret logs every user out.
- Then remove the file from tracking, add `.env` to `.gitignore`, and add a `.env.example` with key names only.
- Rewriting history (`git filter-repo`) to purge it is destructive and rewrites the shared branch. It needs explicit approval and coordination. Rotation is what actually fixes the leak; a purge alone does not.
- **Data leaks found in Phase 6 (Q11):**
  - `GET /bookmarks` sends each author's bcrypt `password` hash. Exclude it on every `populate('user')`.
  - `GET /profile/:username` and `/profile/posts/:username` send any user's `email` and `bookmarks`. Return only public fields to other users, and the full user only to its owner.
  - Check every other route that returns users or populates them, for the same leak.
  - `GET /notification` populates each actor's full user (email, bookmarks, followers, following), with only `password` removed (Phase 7 Q9).

### Phase B11 — Backend: social graph extensions
Branch: `feature/backend-11-social-graph` (from `backend`)
- Endpoints for everything in Phase 11 below, including:
  - comment replies (`GET`/`POST` replies for a comment; the model already has a parent `comment` field)
  - comment and post edit, delete and report (owner-only checks)
  - notification read state (unread count, mark as read), deferred from Phase 2 Q2.
- **Owed by Phase 6:**
  - **One `name` field** (Q5) replaces `firstname` / `lastname`, on signup and on `POST /user/details`. Migrate existing users (`name = fullname`).
  - **One-word names are accepted** ("Ankit"). A user is never forced to give a first and last name. Then Edit Profile replaces its First name and Last name fields with one "Name" field (a small UI follow-up after B11), and Phase 16 gives Sign up one Name field.
  - **Validate `POST /user/details`:** the name is trimmed and 1–50 characters, and the bio is at most 160 code points. Anything else gets a 400 with a `message`.
  - **Decide whether users can change their email** (Q5). If yes, it needs the current password, a format and uniqueness check, and a confirmation sent to the new address. If no, the endpoint ignores `email`.
  - **`timestamps: true` on the user model** (Q1), so the profile can show "Joined". Existing users have no date.
  - **Username availability check** for Sign up (Phase 16): `GET /user/username-available?username=<name>` (public, no auth) returns `{ available: boolean }`. Usernames are compared case-insensitively and validated (allowed characters and length) first. It reveals only what public profile URLs already reveal, but it is unauthenticated, so rate-limit it per IP.
  - **Signup itself must still reject a taken username** with a 409 and a `message`. The check above can race with another signup, and today a duplicate only trips Mongo's unique index: the handler throws and the request hangs.
  - **Unknown username → 404** with a `message` on both profile routes (Q3), instead of a crash. Fix the error middleware's signature (`(err, req, res, next)`) and catch async errors.
- **Owed by Phase 7 (Q1, Q2):**
  - A like notifies the post's (or comment's) author, never the liker's followers, and never yourself.
  - A follow creates `FOLLOWER_TYPE` for the person followed (not on unfollow).
  - A comment stores its `comment` id and notifies by user id, never by comment id.
  - Liking a comment stores the post's id plus the comment's id.
  - `GET /notification` sorts newest first by `created_at` (it compares `createdAt` today, which doesn't exist).
  - Then the UI adds the Follows tab, the quoted comment bubble and "liked your post" (Phase 11).

### Phase B12 — Backend: rich composer (and post validation from Phase 5)
Branch: `feature/backend-12-rich-composer` (from `backend`)
- **Post validation (owed by Phase 5, Q1):** `POST /posts` rejects with 400 and a `message`: a `description` longer than **500 characters** (counted as code points, like the client), and a post with neither text nor an image. Trim the text before saving.
- **Attachment shape (Phase 5, Q2):** accept only `{ secure_url, original_filename }` (later: the asset id from a signed upload). `secure_url` must be `https://res.cloudinary.com/<our cloud>/…`. Anything else → 400. Never store client objects as-is.
- **Signed uploads (Phase 5, Q2):** `POST /uploads/signature` (auth required) returns `{ signature, timestamp, api_key, cloud_name, folder }` for a fixed folder and allowed formats. The API secret stays on the server. Then switch the preset to signed, or retire it, once the client uses this.
- Server-side file type and size limits (the existing Phase 12 rule below).
- Tests for each rule; the API contract is written here before Phase 12 starts.

### Phase B13–B15 — Backend for each feature phase
Each one builds the server side listed in its UI phase below, from `backend`, before that UI phase starts.

### Phase 11 — Social graph extensions
Branch: `feature/redesign-11-social-graph`
- Retweet / repost action, and the retweet count on the post card.
- **Comment replies** (Phase 4 Q4): the reply icon on comment rows and threaded replies.
- Comment ⋯ menu: edit and delete your own comment.
- **Notifications unread** dot on the 🔔 and count badge in the sidebar (Phase 2 Q2).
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
- Sign up has **one Name field** instead of First and Last name, and one word is enough (decided in Phase 6 Q5; needs B11's `name` field).
- **Username taken:** while typing (debounced), Sign up calls B11's availability check and shows "This username is taken" under the field, with Sign up disabled. A 409 from signup itself shows the same error.
- **Delete:** `features/old/` entirely, plus `components/InputField.tsx` if nothing else uses it.
- **Exit:** no `.js`/`.jsx` left in `src/`, and `"allowJs": false` is set.

---

## Cross-cutting rules (every phase)
- Keep existing routes and Redux store keys working while old code still uses them.
- Accessibility: icon-only buttons need `aria-label`, and tap targets must be at least 44px.
- **Loaded data is kept and refreshed quietly, for pages people return to often** (Phase 6 CR3): your own profile, your bookmarks, the feed and notifications. A revisit shows stored data at once and refetches in the background. Pages rarely revisited (other users' profiles, post pages) show the loader each time and are not stored.
- **Tabs:** a tab bar is rendered only when it has two or more tabs to show. With one, show its content without the bar (decided in Phase 6 Q12).
- No secrets in the client. Confirm the Cloudinary upload preset is **unsigned with restricted formats and size**.
- Mockup photos are for local development only (D6). Never commit them.
- Known security issue in the old auth code, to be fixed in Phase 16: the JWT is kept in `localStorage`, where any injected script can read it. Present options (an httpOnly cookie needs server work) and get approval.
- Housekeeping, kept out of these phases: `react-router-dom@6.0.0-beta.0` is a pre-release, and `react-scripts@4` needs the OpenSSL legacy workaround on Node 22.
