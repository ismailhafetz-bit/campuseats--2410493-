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


Week 4 – Custom Hooks, Context and Routing
1. AI tool and reference material
AI tool used: ChatGPT (OpenAI).
How it was used: ChatGPT was used to inspect the existing CampusEats project, interpret the Week 4 lab tasks, suggest a refactoring plan, generate and revise code for hooks, Context, pages and routes, and draft this usage record.
Main reference: The Week 4 lab sheet (`W04_Lab_Sheet`) was used as the requirement reference. The existing CampusEats project and its Week 1–3 code were used as the starting point.
External coding websites: No external coding websites were consulted for the Week 4 implementation recorded here.
2. B1 – Custom Hooks
Lab requirement
The Week 4 task asks for reusable custom hooks. `useLocalStorage` must read and write values to browser local storage and handle errors. `useVendors` must contain the vendor-fetching logic and return `vendors`, `loading`, `error` and `reload`.
AI-recommended code / approach
ChatGPT recommended moving the existing vendor-fetching code out of the main application component and putting it in `src/hooks/useVendors.js`. It also recommended a separate `src/hooks/useLocalStorage.js` hook that uses a lazy state initializer to read saved data and an effect to write updated data.
The central `useLocalStorage` code is:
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
The central `useVendors` approach is:
```jsx
export function useVendors() {
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    fetch('/api/vendors.json', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => setVendors(data))
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [reloadKey])

  const reload = () => {
    setLoading(true)
    setError(null)
    setReloadKey((key) => key + 1)
  }

  return { vendors, loading, error, reload }
}
```
Code/approaches not used
I did not leave the vendor-fetching `fetch()` call inside `App.jsx` or duplicate the same fetch logic separately in every page. The fetch is centralised in `useVendors` so both the Vendor page and Favourites page can use it.
I did not keep the vendor request as a one-time, non-retryable request. The final hook returns `reload`, which is used by the error display's retry action.
I did not allow a cancelled request to update the page state. The final hook uses `AbortController` and ignores `AbortError`.
Final changes made to meet the requirement
Added `src/hooks/useLocalStorage.js`.
Added `src/hooks/useVendors.js`.
Reused the original Week 3 vendor endpoint, `/api/vendors.json`, inside the hook.
Used `useLocalStorage` for persistent cart, order and favourite data in the provider.
Pages now call `useVendors()` rather than implementing their own vendor-fetching effect.
Reason for the changes: The data-fetching and storage logic are separated from the page components, can be reused, and expose the values and functions needed by the lab tasks.
3. B2 – Cart Context
Lab requirement
The Week 4 task asks for cart state and related functions to be shared through Context. It requires a context file, a provider and a `useCart` hook. The shared cart API includes the cart, orders, count, total and cart functions such as adding items, changing quantity, removing items and placing an order.
AI-recommended code / approach
ChatGPT recommended creating `src/context/cart-context.js`, `src/context/CartProvider.jsx` and `src/hooks/useCart.js`. The provider uses the storage hook for persistent data and calculates the count and total from the cart.
Example of the provider's state and derived values:
```jsx
const [cart, setCart] = useLocalStorage('campuseats-cart', [])
const [orders, setOrders] = useLocalStorage('campuseats-orders', [])

const count = cart.reduce((sum, line) => sum + line.qty, 0)
const total = cart.reduce(
  (sum, line) => sum + line.item.price * line.qty,
  0
)
```
Example of the `useCart` consumer hook:
```jsx
export function useCart() {
  const context = useContext(CartContext)

  if (context === null) {
    throw new Error('useCart must be used inside <CartProvider>')
  }

  return context
}
```
Code/approaches not used
I did not keep cart state only in `App.jsx` and pass it through every component as props. That was the earlier Week 3 structure, but it would not demonstrate the shared Context structure required for Week 4.
I did not make each component maintain its own separate cart state, because the header, menu and cart page need to read and update the same cart.
I did not store only the cart count. The final provider stores the cart lines and derives the count and total from those lines.
Final changes made to meet the requirement
Added `src/context/cart-context.js` to create the context.
Added `src/context/CartProvider.jsx` to own the cart and order state and expose the required functions.
Added `src/hooks/useCart.js` to read the context and throw a clear error if it is used outside the provider.
Wrapped the application routes in `CartProvider` in `src/App.jsx`.
Updated `Header.jsx`, `MenuList.jsx` and `CartPage.jsx` to call `useCart()` instead of receiving cart data and handlers as props.
Kept the existing cart behaviour: adding an existing item increases its quantity; changing quantity updates or removes a line when it reaches zero; removing an item deletes the line; placing an order saves the order and clears the cart.
Stored cart and order data using the keys `campuseats-cart` and `campuseats-orders`.
Reason for the changes: Context provides one shared cart state to all routes and removes unnecessary prop passing. The storage hook keeps the cart and order data after a page refresh.
4. B3 – Pages and React Router
Lab requirement
The Week 4 task asks the application to use React Router, a shared layout with `Header`, `Outlet` and `Footer`, and separate pages for Home, Vendor, Cart, Orders and an unknown route (404).
AI-recommended code / approach
ChatGPT recommended replacing the previous view-switching approach with a route table. The main route structure is:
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
The shared layout uses:
```jsx
<>
  <Header />
  <main className="container">
    <Outlet />
  </main>
  <Footer />
</>
```
Code/approaches not used
Did not keep the old `view` state and conditional rendering as the main navigation system. The final implementation uses the URL to select the page, as required by the routing task.
Did not create a separate copy of the header and footer in every page. The pages render inside the shared `Layout` through `Outlet`.
Did not use ordinary click handlers to manually switch between page components. The final navigation uses React Router components and hooks.
Final changes made to meet the requirement
Added page files: `HomePage.jsx`, `VendorPage.jsx`, `CartPage.jsx`, `OrdersPage.jsx` and `NotFoundPage.jsx` under `src/pages/`.
Added `src/components/Layout.jsx` with `Header`, `Outlet` and `Footer`.
Rewrote `src/App.jsx` to define the routes and wrap them with `BrowserRouter` and `CartProvider`.
Updated `VendorCard.jsx` to use `Link` to open `/vendor/:id`.
Updated `Header.jsx` to use `NavLink` for navigation.
Updated `VendorPage.jsx` to use `useParams()` to read the vendor ID from the URL and show a Vendor not found message when there is no matching vendor.
Updated `CartPage.jsx` to use `useNavigate()` to navigate to `/orders` after placing an order.
Moved `CartPage.jsx` from the components folder into the pages folder.
Added the React Router dependency to `package.json`.
Reason for the changes: Each main screen has its own URL, the header and footer remain shared, and the URL determines which page is displayed.
5. B4 – Personal Feature: Favourite Items (matriculation number last digit: 3)
Lab requirement
For the personal feature selected by the last digit 3, the Week 4 task requires Favourite Items to be moved into Context and a separate `/favourites` page to be created.
AI-recommended code / approach
ChatGPT recommended reusing the Week 3 favourite item IDs and toggle logic, but moving the state into `CartProvider`. The provider stores favourite IDs with `useLocalStorage` and exposes `favourites` and `toggleFavourite` through the context value.
```jsx
const [favourites, setFavourites] = useLocalStorage(
  'campuseats-favourites',
  []
)

function toggleFavourite(itemId) {
  setFavourites((currentFavourites) =>
    currentFavourites.includes(itemId)
      ? currentFavourites.filter((id) => id !== itemId)
      : [...currentFavourites, itemId]
  )
}
```
The separate page filters all vendor menu items using the saved IDs:
```jsx
const favouriteItems = vendors.flatMap((vendor) =>
  vendor.menu.filter((item) => favourites.includes(item.id))
)
```
Code/approaches not used
Did not leave the favourites array in `App.jsx` as in the Week 3 version. That would not move the feature into Context as required by Week 4.
Did not keep the old favourites-only checkbox as the only way to view favourite items. The final implementation adds a separate Favourites route and page.
Did not create a second independent favourites state inside `FavouritesPage`. The page reads the shared list through `useCart()`.
Final changes made to meet the requirement
Added persistent favourite IDs to `CartProvider` using the key `campuseats-favourites`.
Added `toggleFavourite` and `favourites` to the context value.
Updated `MenuList.jsx` to use `useCart()` for the favourite status and toggle function, rather than receiving these as props.
Added `src/pages/FavouritesPage.jsx`. It loads vendor data with `useVendors()`, filters the menus by the saved favourite IDs and displays the results through `MenuList`.
Added the `/favourites` route in `App.jsx` and a Favourites navigation link in `Header.jsx`.
Kept the Week 3 item-ID toggle behaviour, but changed where the state is stored and how the user opens the list.
Reason for the changes: Favourite IDs are now shared across pages and persist after a refresh. The separate page fulfils the Week 4 personal-feature requirement.


Week 5 – Firebase Authentication, Protected Routes and Per-User Data
1. AI tool and reference material
AI tool used: Gemini (Google).
How it was used: Gemini was used to help implement Firebase Authentication in CampusEats—guiding the `.env.local` setup, generating the `AuthProvider`, `useAuth`, `authErrors.js`, `LoginPage`, `RegisterPage`, and `ProtectedRoute` code, refactoring `CartProvider.jsx` for per-user storage, and drafting this usage record.
Main reference: The Week 5 lab sheet (`W05_Lab_Sheet_v2`) and slides (`W05_Slides_Firebase_Authentication`) were used as the requirement reference, building directly on the existing Week 1–4 CampusEats project.
External coding websites: No external coding websites were consulted for the Week 5 implementation recorded here.
2. B1 – Firebase Setup and Environment Variables
Lab requirement
Install the `firebase` package, store the 6 Firebase configuration keys in `.env.local` (ignored by Git), record the Firebase project ID in `README.md`, and initialize Firebase Auth in `src/firebase.js` without hard-coding credentials.
AI-recommended code / approach
Gemini recommended creating `.env.local` with all six `VITE_FIREBASE_*` keys and reading them from `import.meta.env` inside `src/firebase.js`.
```js
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
```
Code/approaches not used
I did not hard-code the Firebase configuration object directly inside `src/firebase.js`, because committing secrets or environment-specific config to Git violates the lab security rules.
I did not commit `.env.local` to the repository.
Final changes made to meet the requirement
Installed `firebase` (`^13.2.0`) in `package.json`.
Created `.env.local` with all 6 `VITE_FIREBASE_*` keys for project `campuseats--2410493`.
Confirmed `.gitignore` includes `*.local` so `.env.local` is ignored by Git.
Recorded `Firebase project ID: campuseats--2410493` in `README.md`.
Added `src/firebase.js` exporting `app` and `auth`.
Reason for the changes: Firebase credentials stay out of version control while the app initializes Firebase Authentication cleanly using Vite environment variables.
3. B2 – Auth Context and Provider
Lab requirement
Create `src/context/auth-context.js`, `src/hooks/useAuth.js`, and `src/context/AuthProvider.jsx`. The provider must listen to `onAuthStateChanged` with cleanup, expose a `loading` flag, and provide `register`, `login`, `loginWithGoogle`, and `logout`.
AI-recommended code / approach
Gemini recommended separating the context object, the provider, and the consumer hook (matching the Week 4 Cart Context pattern). Inside `AuthProvider`, `useEffect` subscribes to `onAuthStateChanged` and returns `unsubscribe` for cleanup.
```jsx
useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
    setUser(firebaseUser)
    setLoading(false)
  })
  return unsubscribe
}, [])
```
For registration, `updateProfile` sets the display name and `setUser` updates local state immediately:
```jsx
async function register(name, email, password) {
  const credential = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(credential.user, { displayName: name })
  setUser({ ...credential.user, displayName: name })
}
```
Code/approaches not used
I did not check `auth.currentUser` once on mount instead of using `onAuthStateChanged`, because Firebase resolves the session asynchronously and would miss subsequent sign-in/sign-out changes.
I did not skip returning `unsubscribe` from `useEffect`, which would leave a stale listener mounted.
Final changes made to meet the requirement
Added `src/context/auth-context.js` exporting `AuthContext = createContext(null)`.
Added `src/hooks/useAuth.js` throwing an error if called outside `<AuthProvider>`.
Added `src/context/AuthProvider.jsx` exposing `user`, `loading`, `register`, `login`, `loginWithGoogle`, and `logout`.
Reason for the changes: Authentication state is shared across the entire app, cleans up properly, and prevents premature redirects while Firebase initializes.
4. B3 – Error Mapping, Login Page and Register Page
Lab requirement
Create `src/authErrors.js` to map Firebase error codes to readable messages, and build `LoginPage` and `RegisterPage` with form validation, busy states, friendly errors, and redirect back to `location.state?.from ?? '/'`.
AI-recommended code / approach
Gemini recommended centralizing Firebase error code mapping in `src/authErrors.js` and reusing `location.state?.from ?? '/'` on both auth pages so users return to the page they tried to visit.
```js
export function authErrorMessage(error) {
  return MESSAGES[error.code] ?? 'Something went wrong. Please try again.'
}
```
In `LoginPage` (`src/pages/Loginpage.jsx`), email/password and Google sign-in both navigate to `goTo` with `{ replace: true }`:
```jsx
async function handleSubmit(event) {
  event.preventDefault()
  setError('')
  setBusy(true)
  try {
    await login(email, password)
    navigate(goTo, { replace: true })
  } catch (err) {
    setError(authErrorMessage(err))
  } finally {
    setBusy(false)
  }
}
```
Code/approaches not used
I did not display raw Firebase error strings (`err.message` or `err.code`) directly to the user.
I did not include a Google sign-in button on `RegisterPage.jsx`, keeping registration focused on the name/email/password flow with name validation (`name.trim().length < 3`).
Final changes made to meet the requirement
Added `src/authErrors.js` covering common Firebase Auth error codes (`auth/invalid-credential`, `auth/invalid-email`, `auth/email-already-in-use`, `auth/weak-password`, `auth/too-many-requests`, `auth/popup-closed-by-user`, `auth/popup-blocked`, `auth/network-request-failed`).
Added `src/pages/Loginpage.jsx` with email/password login, Google sign-in, disabled submit while `busy`, `role="alert"` error message, and `state={location.state}` passed to `/register`.
Added `src/pages/RegisterPage.jsx` validating `name.trim().length >= 3`, calling `register()`, disabling submit while `busy`, and redirecting to `location.state?.from ?? '/'`.
Reason for the changes: Users get clear feedback on auth failures and return smoothly to their original destination after signing in.
5. B4 – Protected Routes, App Wiring and Header
Lab requirement
Create `src/components/ProtectedRoute.jsx` that checks `loading` before redirecting, nest `<CartProvider>` inside `<AuthProvider>` in `src/App.jsx` with `/cart` and `/orders` protected, and update `src/components/Header.jsx` to reflect signed-in and signed-out states.
AI-recommended code / approach
Gemini recommended checking `loading` first inside `ProtectedRoute` so the app does not briefly flash `/login` on refresh, then redirecting unauthenticated users with `state={{ from: location.pathname }}`.
```jsx
function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <Loading />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}
```
Code/approaches not used
I did not redirect immediately on `!user` without checking `loading`, because that flashes `/login` before Firebase finishes restoring the session.
I did not put `/`, `/vendor/:id`, or `/favourites` behind `ProtectedRoute`, so guests can still browse menus freely.
Final changes made to meet the requirement
Added `src/components/ProtectedRoute.jsx`.
Updated `src/App.jsx` to wrap `<CartProvider>` inside `<AuthProvider>`, add `/login` and `/register`, and place `/cart` and `/orders` inside `<Route element={<ProtectedRoute />}>`.
Updated `src/components/Header.jsx` to display `Hi, {user.displayName || user.email}` and a `Log out` button (which awaits `logout()` and navigates to `/`) when signed in, or a `Log in` link when signed out.
Reason for the changes: Protected routes guard cart and order screens cleanly while keeping browsing public and navigation accurate.
6. B5 – Personal Feature: Per-User Favourite Items (matriculation number last digit: 3)
Lab requirement
For the personal feature selected by the last digit 3, Week 5 requires favourites to be stored per signed-in user using the key `ce-favs-<uid>`, and guests must be prompted to log in instead of toggling favourites.
AI-recommended code / approach
Gemini recommended splitting `CartProvider.jsx` into an outer `CartProvider` and an inner `UserStore` component keyed by `user.uid` (`key={user.uid}`) so `localStorage` keys reset cleanly whenever the signed-in account changes.
```jsx
function UserStore({ uid, children }) {
  const [cart, setCart] = useLocalStorage(`ce-cart-${uid}`, [])
  const [orders, setOrders] = useLocalStorage(`ce-orders-${uid}`, [])
  const [favourites, setFavourites] = useLocalStorage(`ce-favs-${uid}`, [])
  // ...cart, orders, and favourites handlers
}

export function CartProvider({ children }) {
  const { user } = useAuth()

  if (!user) {
    return (
      <CartContext.Provider
        value={{
          cart: [],
          orders: [],
          count: 0,
          total: 0,
          addToCart: () => {},
          changeQty: () => {},
          removeFromCart: () => {},
          placeOrder: () => {},
          favourites: [],
          toggleFavourite: () => {},
        }}
      >
        {children}
      </CartContext.Provider>
    )
  }

  return (
    <UserStore key={user.uid} uid={user.uid}>
      {children}
    </UserStore>
  )
}
```
Code/approaches not used
I did not keep global `localStorage` keys (`campuseats-cart`, `campuseats-orders`, `campuseats-favourites`), because different accounts on the same browser would share each other's data.
I did not leave `useLocalStorage` directly inside `CartProvider` with dynamic keys without remounting, because React could hold onto stale state when switching users.
Final changes made to meet the requirement
Refactored `src/context/CartProvider.jsx` with `UserStore` keyed by `user.uid` using `ce-cart-${uid}`, `ce-orders-${uid}`, and `ce-favs-${uid}`.
Returned empty read-only defaults when no user is signed in.
Updated `src/components/MenuItemCard.jsx` and `src/pages/FavouritesPage.jsx` to check `user` from `useAuth()` and display `<Link to="/login">Log in to save favourites</Link>` for guests.
Reason for the changes: Each user gets completely isolated cart, order, and favourite data while guests see a clear prompt to sign in before saving favourites.


**Week 6 – Cloud Firestore: CRUD and Real-Time Data**

1. AI tool and reference material
AI tool used: Gemini (Google).
How it was used: Gemini was used to implement Cloud Firestore across CampusEats—guiding the `src/firebase.js` update, building the `src/services/` layer, wiring up live `onSnapshot` hooks and batch order writes, implementing order update/cancel actions, migrating the personal Favourite items feature to Firestore, debugging import and JSX file-extension errors, and drafting this usage record.
Main reference: The Week 6 lab sheet (`W06_Lab_Sheet_v3`), walkthrough slides (`W06_Lab6_Walkthrough_Slides`), and lecture slides (`W06_Slides_Cloud_Firestore`) were used as the requirement reference, building directly on the existing Week 1–5 CampusEats project.
External coding websites: No external coding websites were consulted for the Week 6 implementation recorded here.
2. B1–B2 – Firestore Setup, Services Layer and Seeding
Lab requirement
Create a Firestore database in test mode (`asia-southeast1`), export `db = getFirestore(app)` from `src/firebase.js`, isolate all Firestore calls inside `src/services/`, and build a development-only `/seed` page that writes `public/api/vendors.json` into Firestore using a batch write.
AI-recommended code / approach
Gemini recommended adding `getFirestore(app)` to `src/firebase.js`, creating `src/services/vendors.js` with `subscribeToVendors`, `subscribeToVendor`, `subscribeToMenu` (listening to the `vendors/{vendorId}/menu` subcollection), and `seedDemoData` using `writeBatch(db)`.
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
Code/approaches not used
I did not import firebase/firestore directly inside React pages or components; all database reads and writes stay inside src/services/.
I did not expose /seed in production; it is guarded by import.meta.env.DEV in App.jsx.
Final changes made to meet the requirement
Updated src/firebase.js to export db = getFirestore(app).
Added src/services/vendors.js with subscribeToVendors, subscribeToVendor, subscribeToMenu, and seedDemoData.
Added src/pages/SeedPage.jsx and the dev-only /seed route in src/App.jsx, then seeded vendors and each menu subcollection into Firestore.
Reason for the changes: Keeping Firestore logic in a services layer keeps components simple and makes seeding repeatable and safe via a single atomic batch.
3. B3 – Live Vendors and Menus (onSnapshot)
Lab requirement
Replace the Week 3 fetch('/api/vendors.json') call with live onSnapshot listeners inside useVendors and a new useVendor hook that cleans up both listeners on unmount.
AI-recommended code / approach
Gemini recommended returning unsubscribe from useEffect in useVendors.js and returning a single cleanup function that calls both stopVendor() and stopMenu() in useVendor.js.

JavaScript
useEffect(() => {
  const stopVendor = subscribeToVendor(vendorId, setVendor, (err) => setError(err.message))
  const stopMenu = subscribeToMenu(vendorId, setMenu, (err) => setError(err.message))
  return () => {
    stopVendor()
    stopMenu()
  }
}, [vendorId])
Code/approaches not used
I did not keep one-off fetch() calls or getDoc() reads, because the lab requires live updates without refreshing the page.
Final changes made to meet the requirement
Updated src/hooks/useVendors.js to use subscribeToVendors.
Added src/hooks/useVendor.js with combined listener cleanup.
Updated src/pages/VendorPage.jsx to use useVendor(id) and attach vendorName to each menu item for the cart.
Reason for the changes: Price or vendor edits in the Firestore console appear immediately on screen with no manual refresh and no leaked listeners.
4. B4 – Place Orders (Batch) and Live Order Tracking
Lab requirement
Move placed orders out of localStorage into the top-level orders collection, writing one order per vendor in a single writeBatch with serverTimestamp(), clear the cart after success, and track the signed-in student's orders live with where('studentUid', '==', uid).
AI-recommended code / approach
Gemini recommended grouping cart lines by vendorId with a Map inside src/services/orders.js, committing all vendor orders in one writeBatch, sorting orders newest-first in JavaScript (avoiding a composite index), and using a 'just now' fallback while serverTimestamp() is temporarily null.

JavaScript
const q = query(collection(db, 'orders'), where('studentUid', '==', uid))
Code/approaches not used
I did not keep orders or placeOrder in CartProvider.jsx, and I did not call setOrders after placing an order because onSnapshot updates the list automatically.
I did not combine where('studentUid', '==', uid) with orderBy('createdAt', 'desc') in the Firestore query so a composite index is not required.
Final changes made to meet the requirement
Added src/services/orders.js with placeOrders and subscribeToMyOrders.
Added src/hooks/useMyOrders.js and src/components/OrderStatus.jsx with the step indicator CSS in src/index.css.
Removed orders and placeOrder from src/context/CartProvider.jsx and added clearCart().
Updated src/pages/CartPage.jsx and src/components/CheckoutForm.jsx (prefilling defaultName), and updated src/pages/OrdersPage.jsx to render live orders.
Reason for the changes: Multi-vendor checkouts are saved atomically in the cloud and order status changes appear live across devices.
5. B5 – Change or Cancel an Order (Update and Delete)
Lab requirement
Allow students to change the pickup time (updateDoc) or cancel an order (deleteDoc) only while its status is 'Received', without manually mutating React state.
AI-recommended code / approach
Gemini recommended adding changePickupTime and cancelOrder to src/services/orders.js and creating src/components/OrderActions.jsx with pickup time validation (07:00–22:00), window.confirm before deleting, and conditional rendering in OrdersPage.jsx.

JavaScript
export function changePickupTime(orderId, pickupTime) {
  return updateDoc(doc(db, 'orders', orderId), { pickupTime })
}

export function cancelOrder(orderId) {
  return deleteDoc(doc(db, 'orders', orderId))
}
Code/approaches not used
I did not call setOrders(...) after updating or deleting, because the live onSnapshot listener from B4 handles reflecting the change on screen.
Final changes made to meet the requirement
Updated src/services/orders.js with updateDoc and deleteDoc.
Added src/components/OrderActions.jsx and its CSS in src/index.css.
Updated src/pages/OrdersPage.jsx to render {order.status === 'Received' && <OrderActions order={order} />}.
Reason for the changes: Students can adjust or cancel pending orders cleanly while the UI stays in sync with Firestore.
6. B6 – Personal Feature: Favourite Items in Firestore (matriculation number last digit: 3)
Lab requirement
For the personal feature selected by the last digit 3, Week 6 requires favourites to be stored in favourites/{uid} in Firestore using setDoc(..., { merge: true }) with arrayUnion / arrayRemove, read live with onSnapshot, and kept in sync across browsers.
AI-recommended code / approach
Gemini recommended creating src/services/favourites.js for Firestore operations and src/hooks/useFavourites.js for live subscription and toggling, then updating MenuList.jsx and FavouritesPage.jsx to use useFavourites() instead of useCart().

JavaScript
export function addFavourite(uid, itemId) {
  return setDoc(
    doc(db, 'favourites', uid),
    { itemIds: arrayUnion(itemId) },
    { merge: true },
  )
}
Code/approaches not used
I did not keep favourites or toggleFavourite inside CartProvider.jsx / localStorage, and I did not assume vendor.menu still exists on the vendor document in FavouritesPage.jsx—menus are subscribed to from the menu subcollection.
Final changes made to meet the requirement
Added src/services/favourites.js and src/hooks/useFavourites.js.
Updated src/components/MenuList.jsx and src/pages/FavouritesPage.jsx to read live favourites from Firestore.
Cleaned up src/context/cart-context.js and src/context/CartProvider.jsx to remove leftover orders, placeOrder, and favourites state.
Reason for the changes: Favourites are now stored in the cloud per user and update live across browser sessions.
7. One thing that went wrong and how I fixed it
While wiring up Week 6, Vite threw two errors: Failed to resolve import "../hooks/useFavourites.js" from "src/components/MenuList.jsx" because useFavourites.js had been placed inside src/services/ instead of src/hooks/, and [PARSE_ERROR] Unexpected JSX expression in src/context/cart-context.js because CartProvider JSX had been pasted into the .js context file. I fixed them by moving useFavourites.js to src/hooks/useFavourites.js, keeping only createContext(null) inside src/context/cart-context.js, and moving the CartProvider component back into src/context/CartProvider.jsx.

