AI usage log

Week 1
Tool(s): Claude
What I asked for: I pasted error messages into Claude and asked for help understanding and fixing them. The errors included a GitHub permission error (403) because access was denied to the `MAXWERNAN` account, and a Vite import error in `App.jsx` because the file `./assets/hero.png` could not be resolved.
What I kept, changed or rejected, and why: I used Claude's troubleshooting guidance to understand the GitHub authentication problem and investigate the missing image import in my React project. I followed the relevant suggestions to help identify the causes of the errors.
One thing the AI got wrong and how I fixed it: Claude helped me investigate the errors, but I needed to check the suggestions against my actual project setup. The GitHub error indicated that Git was using the `MAXWERNAN` account, which did not have permission to push to my repository. The Vite error pointed to an image path that could not be resolved. I used these error messages to identify what needed to be checked and corrected.

Week 2
Tool(s): ChatGPT
What I asked for: I asked ChatGPT to help me connect the vendor selection and menu components in `App.jsx`. I needed help understanding how `selectedVendor` changes when a `VendorCard` is clicked and how the selected vendor's menu is displayed using `<MenuList items={selectedVendor.menu} />`. Later, I asked for help connecting the Add to cart button to the cart count across `MenuItemCard.jsx`, `MenuList.jsx`, `App.jsx`, and `Header.jsx`.
What I kept, changed or rejected, and why: I kept the suggested code that connected the components. For example, I used `onAdd={onAdd}` in `MenuList.jsx` to pass the callback to `MenuItemCard.jsx`, and `onClick={() => onAdd(item)}` in `MenuItemCard.jsx` to send the selected item back to `App.jsx`. I also used `<Header cartCount={cart.length} />` so the header could display the current cart count instead of a fixed value. I tested the application in the browser and confirmed that switching vendors changed the displayed menu and clicking Add to cart increased the count.
One thing the AI got wrong and how I fixed it: During an earlier change, an import error occurred because `MenuList.jsx` did not provide a default export. I corrected this by ensuring the file ended with `export default MenuList`, which allowed `App.jsx` to import the component successfully.

Week 3
Tool(s): ChatGPT
What I asked for: I followed the lab sheet for the required tasks. I used ChatGPT for example code for the additional Favourite items feature and help with debugging and CSS issues.
What I kept, changed or rejected, and why: I added two state variables in `App.jsx` to store favourite item IDs and control the Favourites only filter.
```jsx
  const [favourites, setFavourites] = useState([])
  const [favouritesOnly, setFavouritesOnly] = useState(false)
  ```
I added a function to add or remove items from favourites.
```jsx
  function handleToggleFavourite(itemId) {
    setFavourites((currentFavourites) =>
      currentFavourites.includes(itemId)
        ? currentFavourites.filter((id) => id !== itemId)
        : [...currentFavourites, itemId]
    )
  }
  ```
I added filtering to display only favourite items when the checkbox is selected.
```jsx
  const displayedItems = selectedVendor
    ? selectedVendor.menu.filter(
        (item) => !favouritesOnly || favourites.includes(item.id)
      )
    : []
  ```
In `MenuList.jsx`, I passed the favourite status and toggle function to `MenuItemCard.jsx`.
```jsx
  <MenuItemCard
    key={item.id}
    item={item}
    isFavourite={favourites.includes(item.id)}
    onToggleFavourite={onToggleFavourite}
  />
  ```
In `MenuItemCard.jsx`, I added a button to add or remove an item from favourites.
```jsx
  <button onClick={() => onToggleFavourite(item.id)}>
    {isFavourite ? "★ Remove favourite" : "☆ Add favourite"}
  </button>
  ```
I also replaced `src/index.css` with the supplied `campuseats-starter.css` to follow the lab instructions.
One thing the AI got wrong and how I fixed it: The Favourite items feature caused an error because `favourites` was undefined in `MenuList.jsx`. I fixed it by passing the `favourites` array from `App.jsx` and setting an empty array as the default prop value.
```jsx
  function MenuList({ items, favourites = [], onToggleFavourite, onAdd }) {
    // Render menu items here
  }
  ```

Week 4
Tool(s): ChatGPT
What I asked for: I used ChatGPT to inspect my existing CampusEats project, interpret the Week 4 lab sheet (`W04_Lab_Sheet`), suggest a refactoring plan, and generate and revise code for custom hooks, Context, pages and routes. The tasks were `useLocalStorage` and `useVendors` (B1), the cart Context (B2), React Router pages with a shared layout (B3), and moving my personal feature, Favourite items, into Context with a separate `/favourites` page (B4).
What I kept, changed or rejected, and why: I kept the hooks `src/hooks/useLocalStorage.js` and `src/hooks/useVendors.js`. `useLocalStorage` reads saved data with a lazy initializer and writes it in an effect. `useVendors` keeps the Week 3 `/api/vendors.json` fetch, uses `AbortController`, and returns `vendors`, `loading`, `error` and `reload`.
```jsx
  export function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
      try {
        const saved = localStorage.getItem(key)
        return saved !== null ? JSON.parse(saved) : initialValue
      } catch {
        return initialValue
      }
    })
    useEffect(() => {
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch (error) {
        console.error(`Could not save ${key} to localStorage:`, error)
      }
    }, [key, value])
    return [value, setValue]
  }
```
I kept the cart Context as `src/context/cart-context.js`, `src/context/CartProvider.jsx` and `src/hooks/useCart.js`. The provider stores the cart and orders with `useLocalStorage` (`campuseats-cart`, `campuseats-orders`) and calculates `count` and `total` from the cart lines. `useCart` throws a clear error if it is used outside `<CartProvider>`. I wrapped the routes in `CartProvider` in `App.jsx` and updated `Header.jsx`, `MenuList.jsx` and `CartPage.jsx` to call `useCart()` instead of receiving props.
I replaced the old `view` state with React Router. I added `HomePage.jsx`, `VendorPage.jsx`, `CartPage.jsx`, `OrdersPage.jsx` and `NotFoundPage.jsx` under `src/pages/`, a shared `Layout.jsx` with `Header`, `Outlet` and `Footer`, `Link` in `VendorCard.jsx`, `NavLink` in `Header.jsx`, `useParams()` in `VendorPage.jsx` and `useNavigate()` in `CartPage.jsx`.
```jsx
  <BrowserRouter>
    <CartProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="vendor/:id" element={<VendorPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </CartProvider>
  </BrowserRouter>
```
For Favourite items (last digit 3), I moved the Week 3 favourite IDs and toggle logic into `CartProvider` with `useLocalStorage('campuseats-favourites', [])`, and exposed `favourites` and `toggleFavourite` through the context. I added `src/pages/FavouritesPage.jsx`, a `/favourites` route and a Favourites link in `Header.jsx`.
```jsx
  const favouriteItems = vendors.flatMap((vendor) =>
    vendor.menu.filter((item) => favourites.includes(item.id))
  )
```
I did not keep the cart or the favourites array in `App.jsx` as in Week 3, did not keep the `view` state as the main navigation, and did not create a separate favourites state inside `FavouritesPage`, because Week 4 requires shared Context state and URL-based pages.
One thing the AI got wrong and how I fixed it: No specific AI error was recorded for Week 4 in my original log.

Week 5
Tool(s): Gemini
What I asked for: I used Gemini to implement Firebase Authentication in CampusEats using the Week 5 lab sheet (`W05_Lab_Sheet_v2`) and slides (`W05_Slides_Firebase_Authentication`). I asked for help with the `.env.local` setup, `src/firebase.js`, `AuthProvider`, `useAuth`, `authErrors.js`, `LoginPage`, `RegisterPage`, `ProtectedRoute`, and refactoring `CartProvider.jsx` so favourites, cart and orders are stored per user.
What I kept, changed or rejected, and why: I kept the setup that reads the six `VITE_FIREBASE_*` keys from `import.meta.env` in `src/firebase.js`, which exports `app` and `auth`. I did not hard-code the configuration and did not commit `.env.local`. I confirmed `.gitignore` includes `*.local` and recorded `Firebase project ID: campuseats--2410493` in `README.md`.
I kept the Auth Context split into `src/context/auth-context.js`, `src/hooks/useAuth.js` and `src/context/AuthProvider.jsx`. The provider listens with `onAuthStateChanged`, returns `unsubscribe` as cleanup, and exposes `user`, `loading`, `register`, `login`, `loginWithGoogle` and `logout`. I did not check `auth.currentUser` only once on mount, because Firebase resolves the session asynchronously.
```jsx
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
      setLoading(false)
    })
    return unsubscribe
  }, [])
```
I kept `src/authErrors.js`, which maps Firebase error codes to readable messages, so I do not show raw `err.message` to the user. `Loginpage.jsx` has email/password and Google sign-in with a `busy` state, and returns to `location.state?.from ?? '/'`. `RegisterPage.jsx` checks `name.trim().length >= 3` and has no Google button.
I kept `ProtectedRoute.jsx`, which checks `loading` before redirecting, so `/login` does not flash on refresh. I wrapped `<CartProvider>` inside `<AuthProvider>`, put `/cart` and `/orders` inside `ProtectedRoute`, and left `/`, `/vendor/:id` and `/favourites` public. `Header.jsx` now shows `Hi, {user.displayName || user.email}` with a Log out button, or a Log in link.
```jsx
  function ProtectedRoute() {
    const { user, loading } = useAuth()
    const location = useLocation()
    if (loading) return <Loading />
    if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
    return <Outlet />
  }
```
For Favourite items (last digit 3), I refactored `CartProvider.jsx` into an outer `CartProvider` and an inner `UserStore` keyed by `user.uid`, with `ce-cart-${uid}`, `ce-orders-${uid}` and `ce-favs-${uid}`. I did not keep the global keys, because different accounts on the same browser would share data. Guests get empty read-only defaults and see `Log in to save favourites` in `MenuItemCard.jsx` and `FavouritesPage.jsx`.
One thing the AI got wrong and how I fixed it: No specific AI error was recorded for Week 5 in my original log.

Week 6
Tool(s): Gemini
What I asked for: I used Gemini to implement Cloud Firestore across CampusEats using the Week 6 lab sheet (`W06_Lab_Sheet_v3`), walkthrough slides and lecture slides (`W06_Slides_Cloud_Firestore`). I asked for help with `src/firebase.js`, the `src/services/` layer, a dev-only seed page, live `onSnapshot` hooks, batch order writes, changing or cancelling an order, and moving my Favourite items feature (last digit 3) to Firestore.
What I kept, changed or rejected, and why: I kept `db = getFirestore(app)` in `src/firebase.js` and put all Firestore calls inside `src/services/` (`vendors.js`, `orders.js`, `favourites.js`) instead of importing `firebase/firestore` in components. I added a seed function that writes the vendors and each menu subcollection in one `writeBatch`, and a `SeedPage.jsx` shown only when `import.meta.env.DEV` is true.
```js
  export async function seedDemoData(vendors) {
    const batch = writeBatch(db)
    for (const { menu, id, ...vendor } of vendors) {
      batch.set(doc(db, 'vendors', id), vendor)
      for (const { id: itemId, ...item } of menu) {
        batch.set(doc(db, 'vendors', id, 'menu', itemId), item)
      }
    }
    await batch.commit()
  }
```
I replaced the Week 3 `fetch('/api/vendors.json')` with live listeners. `useVendors.js` uses `subscribeToVendors`, and the new `useVendor.js` listens to the vendor and its menu and returns one cleanup that calls `stopVendor()` and `stopMenu()`. `VendorPage.jsx` uses `useVendor(id)` and attaches `vendorName` to each menu item.
I moved orders out of localStorage into the top-level `orders` collection. `placeOrders` groups cart lines by `vendorId` and commits one order per vendor in a single `writeBatch` with `serverTimestamp()`. `subscribeToMyOrders` uses `where('studentUid', '==', uid)` and sorts newest-first in JavaScript, so no composite index is needed. I added `useMyOrders.js` and `OrderStatus.jsx`, removed `orders` and `placeOrder` from `CartProvider.jsx`, and added `clearCart()`.
I added `changePickupTime` (`updateDoc`) and `cancelOrder` (`deleteDoc`) in `src/services/orders.js`, and `OrderActions.jsx`, shown only when `order.status === 'Received'`. I did not call `setOrders` after these, because the `onSnapshot` listener updates the screen.
```js
  export function changePickupTime(orderId, pickupTime) {
    return updateDoc(doc(db, 'orders', orderId), { pickupTime })
  }
  export function cancelOrder(orderId) {
    return deleteDoc(doc(db, 'orders', orderId))
  }
```
For Favourite items, I moved favourites to `favourites/{uid}` using `setDoc(..., { merge: true })` with `arrayUnion` and `arrayRemove`. I added `src/services/favourites.js` and `src/hooks/useFavourites.js`, updated `MenuList.jsx` and `FavouritesPage.jsx` to use `useFavourites()`, and removed the leftover favourites state from `CartProvider.jsx`.
One thing the AI got wrong and how I fixed it: While wiring up Week 6, Vite threw two errors. The first was `Failed to resolve import "../hooks/useFavourites.js"` in `MenuList.jsx`, because `useFavourites.js` had been placed in `src/services/` instead of `src/hooks/`. The second was `[PARSE_ERROR] Unexpected JSX expression` in `src/context/cart-context.js`, because the `CartProvider` JSX had been pasted into the `.js` context file. I moved `useFavourites.js` to `src/hooks/`, kept only `createContext(null)` in `cart-context.js`, and moved the `CartProvider` component back into `src/context/CartProvider.jsx`.

Week 7
Tool(s): Gemini
What I asked for: I used Gemini to implement roles, vendor onboarding and admin approval, the vendor dashboard, Firestore security rules, and the Favourite items security rule for CampusEats using the Week 7 lab sheet (`W07_Lab_Sheet_v3`), slides (`W07_Slides_Roles_Security_Rules_and_Storage`), and component chart (`CampusEats_Components_by_Week7`). I also asked for help wiring up the updated hooks, pages, and `firestore.rules` on top of my Week 6 codebase.
What I kept, changed or rejected, and why: I kept `src/services/users.js` (`ensureUserProfile` and `subscribeToProfile`) and updated `AuthProvider.jsx` to wait on profile/role loading before rendering role-gated pages, plus `RoleRoute.jsx` for UI-level route checks on `/dashboard`, `/admin`, and dev-only `/seed`. In `Header.jsx`, I kept role-based navigation links (`Dashboard`, `Admin`, `Sell food`) and omitted the `(admin)` text suffix since the lab sheet gave no code for it.
For the vendor approval and dashboard flow, I kept `applyAsVendor`, `subscribeToPendingVendors`, and the atomic `approveVendor` batch in `src/services/vendors.js` (which updates both `vendors/{id}.approved` and `users/{uid}.role` to `'vendor'`), along with `BecomeVendorPage.jsx`, `AdminPage.jsx`, `DashboardPage.jsx`, `VendorOrders.jsx`, and `MenuManager.jsx`. I updated `src/services/orders.js`, `VendorPage.jsx`, and `useAllMenus.js` to attach `vendorOwnerUid` to menu items and orders so vendor order queries and order creation rules work from both vendor pages and Favourites. I also kept optional `photoUrl` rendering in `MenuItemCard.jsx` and published `firestore.rules` with `match /favourites/{uid}` restricted via `isUser(uid)`. I did not add `firebase.json` because the lab sheet did not ask for it, and I cleared stale pre-Week-7 cart items so new orders carried `vendorOwnerUid`.
One thing the AI got wrong and how I fixed it: During Week 7 wiring, Vite failed to resolve `../hooks/useSubscription.js` in `AdminPage.jsx` due to a missing/misplaced hook file (repeating the Week 6 folder-placement issue where hooks were confused with `src/services/`). I verified the file paths with `Test-Path`, ensured `useSubscription.js` existed at `src/hooks/useSubscription.js` (matching the copy in `campuseats-week7 (1).zip`), and left the two pre-existing lint warnings (`setLoading` inside effects in `useSubscription.js` and `useVendors.js`) documented rather than refactoring the lecturer's hook pattern.

Week 8
Tool(s): Gemini, Claude
What I asked for: I used Gemini and Claude to implement Week 8 performance optimisations, Vitest and React Testing Library tests, Firebase Hosting configuration, and the Week 8 step of my Favourite items feature for CampusEats using the Week 8 lab sheet (W08_Lab_Sheet_v3), slides (W08_Slides_Performance_Testing_and_Hosting), Hosting guide (W08_Firebase_Hosting_Step_by_Step_v3), and component chart (CampusEats_Components_by_Week8).
What I kept, changed or rejected, and why: I kept memo on MenuItemCard.jsx, useCallback and useMemo in CartProvider.jsx (including clearCart and per-user UserStore), and lazy + Suspense splitting in App.jsx and Layout.jsx for DashboardPage, AdminPage, and SeedPage. For testing, I kept vite.config.js (jsdom + setupTests.js), moved validateCheckout into src/validation.js for CheckoutForm.jsx, and added validation.test.js, MenuItemCard.test.jsx (mocking useAuth), and ProtectedRoute.test.jsx. For Hosting and my feature (digit 3), I kept firebase.json with the SPA rewrite to /index.html and "firestore": { "rules": "firestore.rules" }, added toggleFavouriteIds in src/features.js with useCallback in useFavourites.js and features.test.js, and planned to commit .firebaserc and the live URL in README.md before tagging firebase-done.
One thing the AI got wrong and how I fixed it: The Week 8 notes claimed npm run test:run would have 4 files and 11 tests, and the Hosting snippet omitted .firebaserc and the firebase-done freeze tag. I verified the test files in the bundle (3 tests in validation.test.js, 3 in MenuItemCard.test.jsx, 2 in ProtectedRoute.test.jsx, plus 3 in features.test.js), checked that App.jsx casing matched Loginpage.jsx, and added .firebaserc plus firebase deploy --only hosting,firestore:rules verification to my M2 checklist.