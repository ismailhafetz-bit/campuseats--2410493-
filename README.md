Live URL: https://campuseats--2410493.web.app

Firebase project ID: campuseats--2410493

# CampusEats

A campus food-ordering web app for BICS 3301 Cross-Platform Software Development (IIUM). Students order from campus stalls, vendors run their own stall, and an admin approves new stalls. Built with React and Firebase.

## Features

- Browse approved stalls and their menus, live from Firestore
- Cart that survives a refresh; one order per stall, saved in one batch
- Live order tracker: Received, Preparing, Ready, Collected
- Change the pickup time or cancel an order while it is still Received
- Register, log in, Google sign-in, log out; cart and orders for signed-in users only
- Roles: student, vendor, admin (stored in `users/{uid}`)
- Vendor dashboard: incoming orders with status buttons, menu add, sold out and delete, optional photo link
- Admin page: approve new stall applications
- Favourite items (my personal feature, matric ends in 3)
- Firestore security rules, tests with Vitest, deployed on Firebase Hosting

## Tech

React, React Router, Vite, Firebase (Authentication, Cloud Firestore, Hosting), Vitest and React Testing Library.

## Run it locally

1. `npm install`
2. Create `.env.local` in the project root with the six `VITE_FIREBASE_*` values from the Firebase console (never commit this file).
3. `npm run dev`
4. To make an admin: log in once, then in the Firebase console set `users/{uid}.role` to `admin`. As admin, open `/seed` (development only) and click Load demo data.

## Tests

`npm run test:run` runs the 11 tests: checkout validation, `MenuItemCard`, `ProtectedRoute`, and the favourites toggle.

## Deploy

`npm run deploy` builds the app and deploys Hosting and `firestore.rules`.

## Personal feature: Favourite items

- Week 5: favourites need an account; guests see "Log in to save favourites".
- Week 6: saved in Firestore at `favourites/{uid}` with `arrayUnion` and `arrayRemove`, read live with `onSnapshot`.
- Week 7: security rule so only that user can read and write their `favourites/{uid}`.
- Week 8: `toggleFavouriteIds` in `src/features.js` with tests, and `useCallback` on the toggle.

## My work and credits

- My own shop: Jazz Coffee (`2410493-jazz-coffee`), the first vendor.
- Demo shops from classmates, credited: Adam Idlan, matric 2415935 (Chinese Muslim Restaurant) and Adam bin Naeman, matric 2418711 (Kek Tapak Kuda).

## Documents

- AI use: `AI_USAGE.MD`
- Reflections: `REFLECTION.MD`
- Milestone 2 screenshots: `docs/m2/`