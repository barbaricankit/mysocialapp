# mysocialapp

A social media app using MERN Stack with Redux Toolkit and JavaScript. User athentication using JWT

Key Features: 
- User can make posts. 
- User can like the posts.
- User can comment on the posts.
- User can bookmark the posts and comments.
- User can follow and unfollow other people.
- User can see their own and other peoples profile.

## Project structure

> The UI is being redesigned and migrated to TypeScript phase by phase. See [`docs/REDESIGN_PLAN.md`](docs/REDESIGN_PLAN.md).
> Old JavaScript code is parked in `client/src/features/old/` and deleted feature by feature as the new TypeScript screens replace it. The previous design is kept on the `old-design` branch.

```
client/src/
├── index.tsx                  # entry: providers (Chakra, Redux, Router)
├── app/
│   ├── App.tsx
│   ├── routes.tsx             # all route definitions
│   ├── store.ts               # Redux store, RootState, AppDispatch
│   └── hooks.ts               # typed useAppDispatch / useAppSelector
├── theme/
│   ├── index.ts               # extendTheme(): config (light by default) + global styles
│   ├── foundations.ts         # brand palette, semantic colour tokens (light + dark), radii, shadows, fonts
│   └── variants.ts            # style config for Chakra's Button/Input/Menu (objects, no JSX)
├── layouts/
│   ├── AuthLayout/            # login / sign-in / sign-up shell
│   └── AppShell/              # frame around logged-in pages: mobile/ (header, bottom nav), desktop/ (sidebar, feed search bar, right rail)
├── components/                # shared React components (.tsx) used by 2+ features
│   ├── Logo/
│   ├── UserAvatar/
│   ├── ScreenHeader/          # Back · title · action bar for sub-pages
│   ├── ErrorMessage/          # failed load: message + Try again
│   ├── FollowButton/          # Follow / Following pill (profiles, "Follow back" in notifications)
│   ├── SearchInput/           # rounded search field with 🔍 and a clear ✕
│   ├── UserRow/               # avatar, name, username (no @), optional Follow pill
│   ├── Loader/
│   └── InputField/
├── features/                  # one folder per product feature
│   ├── auth/
│   ├── feed/
│   ├── post/                  # post card, post detail, comments, like/bookmark
│   ├── compose/               # Create post page: text (500 max), one image (Cloudinary), emoji; draft slice
│   │   └── hooks/             # useDraft, useImageUpload, useSubmitPost, useCreatePostLogic
│   ├── profile/               # profile page (Posts · Bookmarks tabs, ⚙ menu), Edit Profile dialog; profile slice
│   │   └── hooks/             # useProfile, useBookmarks, useFollow, useEditProfile, useEditProfileDialog
│   ├── notifications/         # /notifications: All · Likes · Comments tabs, Follow back; kept between visits
│   │   └── hooks/             # useNotifications
│   ├── users/                 # search (desktop dropdown on /, /search page), Find Friends, Suggested for you, followers/following; local state only
│   │   └── hooks/             # useUserSearch, useSuggestions, useFollowList
│   └── old/                   # legacy JS: only auth/ and theme-context/ remain, removed in Phase 16
├── lib/
│   ├── http.ts                # axios instance: base URL + auth header
│   ├── toggleId.ts            # add/remove an id in a list (likes, followers), for reducers
│   ├── countChars.ts          # characters as people see them (post and bio counters)
│   ├── useLoad.ts             # fetch on mount with retry, for lists that aren't stored
│   ├── useGoBack.ts           # Back: previous page, or home when there's none
│   ├── formatPostTime.ts      # "3h" / "Dec 3" timestamps (posts, comments, notifications)
│   └── useBreakpoint.ts       # mobile / desktop / wide (right rail) flags
├── types/                     # shared domain types (User, Post, Comment, Notification) + emoji-picker-react.d.ts
└── test/
    ├── renderWithProviders.tsx
    ├── renderApp.tsx          # the real App at a route and screen width, with a location probe
    └── loggedInState.ts, makePost.ts, makeComment.ts, makeNotification.ts, makePerson.ts   # fixtures
```

Every feature folder has the same shape:

```
features/<feature>/
├── pages/                     # route-level screens
├── components/                # used only by this feature
├── <feature>Slice.ts          # Redux slice + thunks
├── api.ts                     # server calls for this feature
└── types.ts                   # types only this feature uses
```

Conventions:
- **TypeScript only.** New code is written from scratch in TS. Only API calls are carried over from the old code, into a typed `api.ts`.
- **TDD with React Testing Library:** test scenarios are agreed first, the tests are written and fail, then the code is built.
- **Mock only third-party code** in tests: spy on axios (`jest.spyOn(http, 'post')`, `jest.spyOn(axios, 'post')`) or mock a library jsdom can't run (`emoji-picker-react`). Never mock our own components, hooks or modules.
- **Tests sit next to the code they test:** `Foo.tsx` + `Foo.test.tsx`.
- Run `npm test` for the tests and `npx tsc --noEmit` for the type check.
- Colours: use semantic tokens (`bg.canvas`, `bg.surface`, `text.secondary`, `accent`...), never hex values. Buttons: `variant="primary" | "secondary"`. Inputs: `variant="soft"`. Tabs: `variant="line" colorScheme="brand"`.
- Code moves out of a feature into `components/` or `lib/` only when a second feature needs it.
- Import libraries directly (`@chakra-ui/react`, `react-redux`). Do not re-export them through `index` barrels.
- Import project files from `src` (`import { useAppSelector } from 'app/hooks'`), never with `../`. Only a file in the **same folder** uses `./File`. ESLint enforces this for `.ts`/`.tsx` files (`no-restricted-imports` in `client/package.json`).

## Screenshots (old design)

Desktop View

![alt text](https://res.cloudinary.com/ankitneog/image/upload/v1627053572/Desktop_View_qbngd2.png)

Mobile Dark and Light Mode View

![alt text](https://res.cloudinary.com/ankitneog/image/upload/v1627053570/Mobile_Home_Dark_Mode_pakfkk.png)
![alt text](https://res.cloudinary.com/ankitneog/image/upload/v1627053570/Mobile_Home_Light_Mode_yjppm7.png)

Mobile Nav and Tweet Page

![alt text](https://res.cloudinary.com/ankitneog/image/upload/v1627053569/Mobile_Nav_Page_ocw06b.png)
![alt text](https://res.cloudinary.com/ankitneog/image/upload/v1627053569/Mobile_Tweet_Page_l1x53d.png)
