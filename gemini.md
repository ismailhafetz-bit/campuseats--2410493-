# Gemini Code Source Log (Lab 6 – Local Only)

> **Excluded from Git via `.gitignore`.**  
> Tracks code created or completed outside the provided Week 6 slides/lab sheet and explains why.

---

## Policy
- **Based on slides / lab sheet:** No entry needed (standard course code).
- **Outside slides / custom creation:** Logged below with file path, what was added, and why.

---

## Entries (Lab 6: Cloud Firestore)

| File | Function / Section | Source | Why It Was Added / Completed |
| :--- | :--- | :--- | :--- |
| `src/services/vendors.js` | `subscribeToMenu` (`TODO 1`) | Lab hint + custom completion | The lab sheet only provides a `TODO 1` comment and hint, not the full body. |
| `src/hooks/useVendor.js` | Cleanup return (`TODO 2`) | Lab hint + custom completion | The lab sheet leaves the combined `stopVendor()` + `stopMenu()` cleanup as `TODO 2`. |
| `src/services/orders.js` | `subscribeToMyOrders` (`TODO 3`) | Lab hint + custom completion | The lab sheet leaves the `query(collection(db, 'orders'), where('studentUid', '==', uid))` line as `TODO 3`. |
| `src/pages/CartPage.jsx` | `handlePlaceOrder` (`TODO 4`) | Lab hint + custom completion | The lab sheet leaves the `await placeOrders(...)`, `clearCart()`, `navigate('/orders')` sequence as `TODO 4`. |
| `src/services/orders.js` | `cancelOrder` (`TODO 5`) | Lab hint + custom completion | The lab sheet leaves `return deleteDoc(doc(db, 'orders', orderId))` as `TODO 5`. |
| `src/services/favourites.js` *(planned)* | `subscribeToFavourites`, `toggleFavourite` | Custom creation (B6) | Personal feature #3 (`favourites/{uid}` with `setDoc(..., { merge: true })`, `arrayUnion`/`arrayRemove`, `onSnapshot`) is specified in the B6 table, not given as full code in the slides. |
| `src/context/CartProvider.jsx` / `MenuItemCard.jsx` / `FavouritesPage.jsx` *(planned)* | Wiring Firestore favourites | Custom creation (B6) | Adapts existing Lab 5 localStorage favourites to the new Firestore `favourites` service. |