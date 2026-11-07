# AI usage log

## Week 1

- **Tool(s): Claude
- **What I asked for:** I pasted error messages into Claude and asked for help understanding and fixing them. The errors included a GitHub permission error (403) because access was denied to the `MAXWERNAN` account, and a Vite import error in `App.jsx` because the file `./assets/hero.png` could not be resolved.
- **What I kept, changed or rejected, and why:** I used Claude's troubleshooting guidance to understand the GitHub authentication problem and investigate the missing image import in my React project. I followed the relevant suggestions to help identify the causes of the errors.
- **One thing the AI got wrong and how I fixed it:** Claude helped me investigate the errors, but I needed to check the suggestions against my actual project setup. The GitHub error indicated that Git was using the `MAXWERNAN` account, which did not have permission to push to my repository. The Vite error pointed to an image path that could not be resolved. I used these error messages to identify what needed to be checked and corrected.

## Week 2
Tool(s): ChatGPT

- **What I asked for:** I asked ChatGPT to help me connect the vendor selection and menu components in App.jsx. I needed help understanding how selectedVendor changes when a VendorCard is clicked and how the selected vendor's menu is displayed using <MenuList items={selectedVendor.menu} />. Later, I asked for help connecting the Add to cart button to the cart count across MenuItemCard.jsx, MenuList.jsx, App.jsx, and Header.jsx.

- **What I kept, changed or rejected, and why:** I kept the suggested code that connected the components. For example, I used onAdd={onAdd} in MenuList.jsx to pass the callback to MenuItemCard.jsx, and onClick={() => onAdd(item)} in MenuItemCard.jsx to send the selected item back to App.jsx. I also used <Header cartCount={cart.length} /> so the header could display the current cart count instead of a fixed value. I tested the application in the browser and confirmed that switching vendors changed the displayed menu and clicking Add to cart increased the count.

- **One thing the AI got wrong and how I fixed it:** During an earlier change, an import error occurred because MenuList.jsx did not provide a default export. I corrected this by ensuring the file ended with export default MenuList, which allowed App.jsx to import the component successfully.


## Week 3

- **Tool(s):** ChatGPT

- **What I asked for:** I followed the lab sheet for the required tasks. I used ChatGPT for example code for the additional Favourite items feature and help with debugging and CSS issues.

- **What I kept, changed or rejected, and why:** I added two state variables in `App.jsx` to store favourite item IDs and control the Favourites only filter.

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

- **One thing the AI got wrong and how I fixed it:** The Favourite items feature caused an error because `favourites` was undefined in `MenuList.jsx`. I fixed it by passing the `favourites` array from `App.jsx` and setting an empty array as the default prop value.

  ```jsx
  function MenuList({ items, favourites = [], onToggleFavourite, onAdd }) {
    // Render menu items here
  }
  ``'

  # Week 4 – Custom Hooks, Context and Routing

## 1. AI tool and reference material

- **AI tool used:** ChatGPT (OpenAI).
- **How it was used:** ChatGPT was used to inspect the existing CampusEats project, interpret the Week 4 lab tasks, suggest a refactoring plan, generate and revise code for hooks, Context, pages and routes, and draft this usage record.
- **Main reference:** The Week 4 lab sheet (`W04_Lab_Sheet`) was used as the requirement reference. The existing CampusEats project and its Week 1–3 code were used as the starting point.
- **External coding websites:** No external coding websites were consulted for the Week 4 implementation recorded here.

## 2. B1 – Custom Hooks

### Lab requirement

The Week 4 task asks for reusable custom hooks. `useLocalStorage` must read and write values to browser local storage and handle errors. `useVendors` must contain the vendor-fetching logic and return `vendors`, `loading`, `error` and `reload`.

### AI-recommended code / approach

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

### Code/approaches not used

- I did not leave the vendor-fetching `fetch()` call inside `App.jsx` or duplicate the same fetch logic separately in every page. The fetch is centralised in `useVendors` so both the Vendor page and Favourites page can use it.
- I did not keep the vendor request as a one-time, non-retryable request. The final hook returns `reload`, which is used by the error display's retry action.
- I did not allow a cancelled request to update the page state. The final hook uses `AbortController` and ignores `AbortError`.

### Final changes made to meet the requirement

- Added `src/hooks/useLocalStorage.js`.
- Added `src/hooks/useVendors.js`.
- Reused the original Week 3 vendor endpoint, `/api/vendors.json`, inside the hook.
- Used `useLocalStorage` for persistent cart, order and favourite data in the provider.
- Pages now call `useVendors()` rather than implementing their own vendor-fetching effect.

**Reason for the changes:** The data-fetching and storage logic are separated from the page components, can be reused, and expose the values and functions needed by the lab tasks.

## 3. B2 – Cart Context

### Lab requirement

The Week 4 task asks for cart state and related functions to be shared through Context. It requires a context file, a provider and a `useCart` hook. The shared cart API includes the cart, orders, count, total and cart functions such as adding items, changing quantity, removing items and placing an order.

### AI-recommended code / approach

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

### Code/approaches not used

- I did not keep cart state only in `App.jsx` and pass it through every component as props. That was the earlier Week 3 structure, but it would not demonstrate the shared Context structure required for Week 4.
- I did not make each component maintain its own separate cart state, because the header, menu and cart page need to read and update the same cart.
- I did not store only the cart count. The final provider stores the cart lines and derives the count and total from those lines.

### Final changes made to meet the requirement

- Added `src/context/cart-context.js` to create the context.
- Added `src/context/CartProvider.jsx` to own the cart and order state and expose the required functions.
- Added `src/hooks/useCart.js` to read the context and throw a clear error if it is used outside the provider.
- Wrapped the application routes in `CartProvider` in `src/App.jsx`.
- Updated `Header.jsx`, `MenuList.jsx` and `CartPage.jsx` to call `useCart()` instead of receiving cart data and handlers as props.
- Kept the existing cart behaviour: adding an existing item increases its quantity; changing quantity updates or removes a line when it reaches zero; removing an item deletes the line; placing an order saves the order and clears the cart.
- Stored cart and order data using the keys `campuseats-cart` and `campuseats-orders`.

**Reason for the changes:** Context provides one shared cart state to all routes and removes unnecessary prop passing. The storage hook keeps the cart and order data after a page refresh.

## 4. B3 – Pages and React Router

### Lab requirement

The Week 4 task asks the application to use React Router, a shared layout with `Header`, `Outlet` and `Footer`, and separate pages for Home, Vendor, Cart, Orders and an unknown route (404).

### AI-recommended code / approach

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

### Code/approaches not used

- not keep the old `view` state and conditional rendering as the main navigation system. The final implementation uses the URL to select the page, as required by the routing task.
- not create a separate copy of the header and footer in every page. The pages render inside the shared `Layout` through `Outlet`.
- not use ordinary click handlers to manually switch between page components. The final navigation uses React Router components and hooks.

### Final changes made to meet the requirement

- Added page files: `HomePage.jsx`, `VendorPage.jsx`, `CartPage.jsx`, `OrdersPage.jsx` and `NotFoundPage.jsx` under `src/pages/`.
- Added `src/components/Layout.jsx` with `Header`, `Outlet` and `Footer`.
- Rewrote `src/App.jsx` to define the routes and wrap them with `BrowserRouter` and `CartProvider`.
- Updated `VendorCard.jsx` to use `Link` to open `/vendor/:id`.
- Updated `Header.jsx` to use `NavLink` for navigation.
- Updated `VendorPage.jsx` to use `useParams()` to read the vendor ID from the URL and show a Vendor not found message when there is no matching vendor.
- Updated `CartPage.jsx` to use `useNavigate()` to navigate to `/orders` after placing an order.
- Moved `CartPage.jsx` from the components folder into the pages folder.
- Added the React Router dependency to `package.json`.

**Reason for the changes:** Each main screen has its own URL, the header and footer remain shared, and the URL determines which page is displayed.

## 5. B4 – Personal Feature: Favourite Items (matriculation number last digit: 3)

### Lab requirement

For the personal feature selected by the last digit 3, the Week 4 task requires Favourite Items to be moved into Context and a separate `/favourites` page to be created.

### AI-recommended code / approach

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

### Code/approaches not used

-  not leave the favourites array in `App.jsx` as in the Week 3 version. That would not move the feature into Context as required by Week 4.
- not keep the old favourites-only checkbox as the only way to view favourite items. The final implementation adds a separate Favourites route and page.
- not create a second independent favourites state inside `FavouritesPage`. The page reads the shared list through `useCart()`.

### Final changes made to meet the requirement

- Added persistent favourite IDs to `CartProvider` using the key `campuseats-favourites`.
- Added `toggleFavourite` and `favourites` to the context value.
- Updated `MenuList.jsx` to use `useCart()` for the favourite status and toggle function, rather than receiving these as props.
- Added `src/pages/FavouritesPage.jsx`. It loads vendor data with `useVendors()`, filters the menus by the saved favourite IDs and displays the results through `MenuList`.
- Added the `/favourites` route in `App.jsx` and a Favourites navigation link in `Header.jsx`.
- Kept the Week 3 item-ID toggle behaviour, but changed where the state is stored and how the user opens the list.

**Reason for the changes:** Favourite IDs are now shared across pages and persist after a refresh. The separate page fulfils the Week 4 personal-feature requirement.


