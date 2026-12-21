# Week 1 Reflection

## 1. What is the difference between building a UI imperatively and declaratively?

Imperative programming explains the steps needed to change the user interface manually. React uses a declarative approach, where we describe what the interface should look like based on the current data and state.

## 2. Why must a component name start with a capital letter?

React uses capitalised names to identify custom components. Lowercase names are treated as built-in HTML elements.

## 3. What does a fragment do, and why not just use a div?

A fragment (`<>...</>`) allows a component to return multiple elements without adding an extra DOM element. It keeps the HTML structure cleaner when a wrapper is unnecessary.

## 4. Name one benefit of splitting the UI into small components.

Small components make code easier to understand, maintain and reuse. For example, Header and Footer can be managed separately from the menu.

# week 2 Reflection 

During Week 2, I had difficulty connecting useState, onAdd, and props across App.jsx, MenuList.jsx, and MenuItemCard.jsx. I learned how the selected vendor updates the menu and how clicking Add to cart updates the cart count in Header.jsx. I also encountered an import error with MenuList.jsx and fixed the missing default export. Testing the application helped me understand how to connect components and troubleshoot errors. 

# Week 6 Reflection

## Question 1: From Place order to My Orders

When I click Place order, `handleSubmit` in `CheckoutForm` runs `validateCheckout`, and if there are no errors it calls `onPlaceOrder`, which is `handlePlaceOrder` in `CartPage`. That function awaits `placeOrders(user, cart, details)` in `services/orders.js`. `placeOrders` groups the cart lines by `vendorId` with a Map, creates a `writeBatch(db)`, and for each vendor adds one new order document with an auto id, `studentUid`, `status: 'Received'` and `createdAt: serverTimestamp()`. Then `batch.commit()` saves all the orders, or none of them if one fails. After that `handlePlaceOrder` calls `clearCart()` and `navigate('/orders')`. On the Orders page, `useMyOrders` has already started `subscribeToMyOrders`, an `onSnapshot` listener on the orders where `studentUid` equals my uid. When the new documents arrive, the listener sorts them newest first and calls the hook's `setOrders`, so the page redraws. I never call `setOrders` myself in the page because the listener does it for every create, update and delete.

## Question 2: Why orders is top-level and why values are copied

Orders is a top-level collection because it grows without limit and has to be read in two different ways, a student reads their own orders with `where('studentUid', '==', uid)`, and a vendor reads theirs with `where('vendorOwnerUid', '==', uid)`. If orders were inside each vendor, a student would have to read every shop to find their orders. Firestore has no JOIN, so each order copies `vendorName` and each item's `name` and `price` and the Orders page can show everything from one document. The copy also keeps the price the student actually paid. If a vendor later changes a price, renames an item or deletes it, the old order still shows the correct receipt. The ids (`vendorId`, `itemId`) are still stored, but only as plain strings that Firestore does not check.

## Question 3: My personal feature (Favourite items)

My feature is Favourite items (matric ends in 3). Its data is in the document `favourites/{uid}`, one document per user, with one field `itemIds`, an array of menu item ids. `addFavourite` and `removeFavourite` in `services/favourites.js` write it with `setDoc(..., { merge: true })` and `arrayUnion` or `arrayRemove`, so the document is created the first time and only that field changes. It is read live with `onSnapshot` in `subscribeToFavourites`, and this is the line that reads the data:

```js
(snap) => onData(snap.exists() ? (snap.data().itemIds ?? []) : []),
```

`useFavourites` gives `favouriteIds` to `MenuList`, which decides whether each heart button shows Add favourite or Remove favourite, and `FavouritesPage` uses the same list. Because it is in Firestore, the hearts are the same in two browsers after login.

## Bug I hit in Week 6

Vite stopped with `Failed to resolve import "../hooks/useFavourites.js"` in `MenuList.jsx`. The cause was that `useFavourites.js` had been saved in `src/services/` instead of `src/hooks/`. A second error, `[PARSE_ERROR] Unexpected JSX expression`, came from `src/context/cart-context.js`, because the `CartProvider` JSX had been pasted into the `.js` context file. I moved `useFavourites.js` into `src/hooks/`, kept only `createContext(null)` in `cart-context.js`, and moved the `CartProvider` component back into `CartProvider.jsx`.

# Week 7 Reflection

## Question 1: One rule explained

I chose the `create` rule for orders. `allow create: if signedIn()` means the request must come from a logged-in user, so guests are stopped immediately. `request.resource.data.studentUid == request.auth.uid` means the order I send must carry my own UID, so nobody can place an order in someone else's name. `request.resource.data.status == 'Received'` forces every new order to start at Received, so a student cannot create an order that is already Ready. The last line, `vendorOwnerUid == vendorOwner(request.resource.data.vendorId)`, looks up the real shop in `vendors` and checks that the owner written on the order matches the shop's owner. This stops a student from sending an order to the wrong vendor's dashboard. If any one of the four conditions is false, the write is denied.

## Question 2: Who can read and write each collection

| Collection | Who can read | Who can write |
|---|---|---|
| users | The user themselves, or an admin | Create: the user, as student only. Update: an admin, or the user without changing their role. Delete: an admin |
| vendors | Anyone if approved is true; otherwise the owner or an admin | Create: a signed-in user for their own unapproved shop, or an admin. Update: the owner (but not approved or ownerUid) or an admin. Delete: an admin |
| menu | Anyone | The shop's owner or an admin |
| orders | The student who placed it, the vendor who owns the shop, or an admin | Create: the student, with status Received. Update: the vendor can change only status; the student can change only pickupTime while Received. Delete: the student, only while Received |

My rules also give favourites/{uid} read and write access to that user only. This means students cannot change roles, menus or other people's orders, and vendors can only manage their own shop and its orders.

## Question 3: Why hiding buttons is not enough

Hiding the vendor buttons in React only changes what the page shows. Anyone can open DevTools with F12 and call `updateDoc` straight from the browser console, using the same Firebase connection as the app. The browser can never be fully trusted, because the user controls it. What actually stops a student is the Firestore Security Rule on the menu path, which Google checks on the server for every request. The menu write rule only allows an admin or the shop's owner, so a student's `updateDoc` on a menu price returns `permission-denied`. I proved this in the Rules Playground, where a student update on a menu item was denied. `RoleRoute` only keeps the interface tidy and is not real security.

# Week 8

## Question 1: My tests

I wrote 11 tests with Vitest and React Testing Library, and all of them pass. These are four of them:

- **Reports every missing field** (`validateCheckout`): checks that an empty form gives errors for name, mahallah and pickup time. It would catch a field that is no longer checked.
- **Rejects a pickup time outside opening hours** (`validateCheckout`): checks that 23:15 is refused. It would catch a broken time range.
- **Disables the button when the item is sold out** (`MenuItemCard`): checks the Sold out button is disabled. It would catch students adding sold-out items.
- **Goes back to the start when toggled twice** (Favourites): checks that adding then removing a favourite gives the same list. It would catch a favourite that can never be removed.

## Question 2: My deployment

I deployed CampusEats to Firebase Hosting. First I ran `npm run test:run` to check that all the tests passed. Then I installed the Firebase tools with `npm install -g firebase-tools`, logged in with `firebase login`, and ran `firebase init hosting`. In `init` I chose my existing project, set the public directory to `dist`, answered Yes to single-page app and No to GitHub. Then I ran `npm run deploy`, which builds the app and uploads it with my `firestore.rules`. My live URL is https://campuseats--2410493.web.app. One problem I hit was that PowerShell said `firebase` was not recognized, because the Firebase tools were not installed yet, so I fixed it by running `npm install -g firebase-tools` and opening a new terminal. After deploying, I opened `/vendor/2410493-jazz-coffee` directly in a new tab and it loaded the shop's menu, which shows the rewrite in `firebase.json` is working.

## Question 3: One thing I would change

- **What I would change:** I would fix the lint errors in `useSubscription.js` and `useVendors.js`, where state is set directly inside an effect.
- **Why I would change it:** Setting state in the effect body causes an extra render, and ESLint reports it as an error.
- **Impact:** The app would have fewer wasted renders and a clean lint run.