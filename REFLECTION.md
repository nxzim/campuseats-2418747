## Week 1 Reflection

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

In an imperative approach, you manually instruct the browser step-by-step on how to select, modify, and append DOM elements. In a declarative approach with React, you simply describe what the UI should look like based on the current state, and React automatically computes and applies DOM updates.

2. Why must a component name start with a capital letter?

React uses capitalization to differentiate between standard HTML elements (like <div> or <button>) and custom React components (like <Header /> or <VendorCard />). Lowercase names are compiled directly into native DOM strings rather than function calls.

3. What does a fragment <>...</> do, and why not just use a <div>?

React requires a component to return a single root element. A fragment groups multiple elements together without rendering an unnecessary wrapper node into the actual DOM, which prevents unwanted layout bugs in CSS Grid and Flexbox containers.

4. Name one benefit of splitting the UI into small components.

It improves maintainability and reusability. Encapsulating logic and layout into isolated components (like MenuItemCard) means you can update or fix a specific element in one place without cluttering or breaking the rest of the application.

## Week 2 Reflection

1. What is the difference between props and state in React?

Props are read-only configuration values passed down from a parent component to customize its child. State is internal memory managed within the component itself that, when modified via its setter function, causes the component to re-render.

2. Why should state be treated as immutable (never modifying arrays/objects directly)?

React determines whether to re-render by checking if object or array references have changed in memory. Mutating an array directly (e.g., using cart.push()) keeps the same reference, causing React to miss the update and fail to refresh the UI.

3. What does "lifting state up" mean, and when should you do it?

Lifting state up means moving a piece of state to the closest common ancestor of two or more components. You do this when multiple sibling components need access to the same shared data, such as when MenuList needs to add items to a cart that Header displays.

4. Why must every item rendered in a .map() list have a unique key prop?

Keys provide elements with a stable identity between renders. This enables React’s virtual DOM reconciliation algorithm to identify exactly which items have been added, moved, or deleted, avoiding costly and buggy full-list re-renders.

## Week 3 Reflection

1. What is a controlled input in React, and how does it work?

A controlled input is a form field whose visible value is driven directly by React state via value={...}. Any typing or interaction triggers an onChange event that updates state, creating a single, predictable source of truth.

2. Why do we derive values (like cartCount and total) instead of storing them in their own state?

Derived values can be computed on the fly on every render using methods like .reduce(). Storing them in separate state variables creates redundant sources of truth that can easily become desynchronized or cause unnecessary extra re-renders.

3. Why is an AbortController cleanup function needed inside useEffect when fetching data?

If a user leaves a page before an asynchronous fetch request completes, the component unmounts while the request is still pending. The controller.abort() cleanup cancels the network call, preventing memory leaks and avoiding setting state on an unmounted component.

4. Why does React Strict Mode execute useEffect twice during development?

Strict Mode deliberately runs effects and their cleanups twice on initial mount to help developers catch missing cleanup functions, unhandled subscriptions, or hidden side effects before the code goes to production.

## Week 4 Reflection

1. What problem does the Context API solve compared to passing props?

Context eliminates "prop drilling," where state and updater functions have to be passed down through intermediate components that do not actually need them. It allows deeply nested components anywhere in the tree to access shared data (like useCart()) directly.

2. What is the purpose of extracting logic into custom hooks like useLocalStorage or useVendors?

Custom hooks extract reusable stateful logic into clean, modular functions separated from UI markup. This keeps page components lightweight, readable, and focused purely on layout while encapsulating side effects and storage logic.

3. How does React Router change the way multi-page web applications work compared to traditional websites?

Traditional websites request a brand-new HTML document from the server on every link click, causing full-page reloads. React Router enables client-side routing, intercepting URL changes in JavaScript and swapping only the matched components inside <Outlet /> instantly without refreshing the page.

4. Why is reading parameters from the URL (useParams) better than storing the selected vendor in local component state?

Using URL parameters allows pages to be deep-linked, bookmarked, and shared directly between users. It also restores native browser functionality, allowing users to navigate forward and backward through their browsing history smoothly.

## Week 5 — Firebase Authentication & Personal Feature (Digit 7)

1. What I built: I integrated Firebase Authentication (AuthProvider.jsx, useAuth.js) supporting both email/password and Google sign-in, persistent auth state across page refreshes, and route protection via ProtectedRoute.jsx. I also implemented Digit 7: Order Notes Per Item in CartItem.jsx and CartProvider.jsx.

2. Key challenge & solution: Because useLocalStorage reads its key once on mount, switching between two user accounts (or logging out to a guest session) could leak the previous user's cart and item notes. I solved this by splitting an InnerCartProvider inside CartProvider and passing key={user ? user.uid : 'guest'}. Whenever the signed-in user changes, React cleanly remounts the cart state with the new UID-scoped key (ce-cart-${uid}), while guests see "Log in to add notes" instead of the note textarea.

## Week 6 — Firestore CRUD, Real-Time Orders & Data Model (M2 Prep)

1. How an order flows: A student browses Melati Cafe's menu loaded from vendors/{id}/menu, adds items (with optional per-item notes) to the cart, and submits CheckoutForm. src/services/orders.js writes a new document to the top-level orders/{id} collection stamped with studentUid, vendorId, vendorOwnerUid, status: 'Received', createdAt, and a snapshot of the cart items (including each item's note). Both the student (OrdersPage) and the vendor (VendorOrders) subscribe to real-time updates via Firestore onSnapshot listeners, which unsubscribe automatically in useEffect cleanup functions to prevent memory leaks.

2. Why the data has this shape:

Putting menu as a subcollection under vendors/{id} scopes menu queries cleanly to a single shop and lets security rules check ownership against the parent vendor document.

Keeping orders as a top-level collection lets students query by studentUid and vendors query by vendorOwnerUid without scanning across vendor subcollections.

Snapshotting item name, price, qty, and note inside each order's items array ensures past order receipts never change if a vendor later edits a price or deletes a dish.

## Week 7 — Roles, Vendor Dashboard & Security Rules

1. Who reads and writes what:

users/{uid}: Readable by the owner and admins; users can create their own doc only with role == 'student' and cannot modify their role on update (only admins can change roles).

vendors/{id}: Publicly readable once approved == true (plus readable by its ownerUid and admins); signed-in users can apply to create a vendor with approved == false, owners can edit their own shop without altering approved or ownerUid, and admins control approval/deletion.

vendors/{id}/menu/{itemId}: Publicly readable; writable only by the parent vendor's ownerUid or an admin.

orders/{id}: Readable only by the buyer (studentUid), the shop owner (vendorOwnerUid), or an admin.

2. One rule explained (match /orders/{orderId}):

allow create requires signedIn(), request.resource.data.studentUid == request.auth.uid, and request.resource.data.status == 'Received', preventing users from impersonating another student or faking an already-completed order.

allow update lets admins and the shop's vendorOwnerUid advance the order status, while allowing the student who placed the order to update only if request.resource.data.status == resource.data.status (blocking students from changing their own order status).

allow delete lets a student cancel their own order only while resource.data.status == 'Received'.

## Week 8 — Performance, Testing, Deployment & Reflection 

1. Performance & Testing: I wrapped MenuItemCard in React.memo, stabilised CartProvider handlers with useCallback/useMemo, and code-split route pages with React.lazy and Suspense. I then set up Vitest and React Testing Library with 8 passing tests across validation.test.js, MenuItemCard.test.jsx, and ProtectedRoute.test.jsx.

2. Real bug fixed: MenuItemCard.test.jsx initially failed all 3 tests with Error: useCart must be used within a CartProvider because MenuItemCard calls useCart() directly. Mocking ../hooks/useCart.js with vi.mock isolated the component from Firebase Auth/Context and allowed asserting expect(addToCart).toHaveBeenCalledWith(item).

3. Deployment: Deployed CampusEats to Firebase Hosting at https://campuseats-2418747.web.app/ using npm run deploy. Configuring "rewrites": [{ "source": "**", "destination": "/index.html" }] in firebase.json fixed potential 404 errors on deep links like /orders, ensuring ProtectedRoute redirects unauthenticated visitors to /login.

4. One thing I would change: During mutation testing, temporarily changing the opening time in src/validation.js from '07:00' to '09:00' still passed all 8 tests because my valid test used '12:30' and my invalid test used '23:15'. Next time, I would write explicit boundary tests ('06:59', '07:00', '22:00', '22:01') so edge-case regressions in validation rules are caught immediately.

## Week 9 Reflection

1. What is the app shell model, and how does it apply to CampusEats?

The app shell model separates the minimal core UI needed to load instantly (HTML, CSS, core JavaScript, manifest, and icons) from dynamic data that can arrive later from the network. In CampusEats, public/sw.js caches the shell and hashed /assets/ files so /, /orders, and /cart open offline, while live menus and orders still load from Firestore until Week 11.

2. What happens during a service worker's lifecycle (register, install, activate, fetch)?

First, register (src/registerSW.js) registers /sw.js in production builds only (import.meta.env.PROD). Next, install runs once per new version and caches the app shell and hashed Vite assets. When ready, activate deletes older cache versions and calls self.clients.claim() to take control of open pages. Finally, fetch intercepts page requests—serving navigation requests network-first (falling back to cached /index.html) and static assets cache-first.

3. Why must the service worker ignore non-GET requests, external origins, and /__/ paths?

Writes (POST/PUT/DELETE) and cross-origin requests to Firebase or Google cannot safely be served from a static asset cache. Ignoring paths starting with /__/ is specifically important on Firebase Hosting because Google sign-in runs under /__/auth/, and caching it would break authentication.

4. Why add Cache-Control: no-cache for /sw.js in firebase.json, and how does my personal feature work with Week 9?

Setting no-cache on /sw.js ensures browsers and phones always check Firebase Hosting for the latest service worker instead of holding onto a stale copy. For my personal feature (Digit 7: Order Notes Per Item), I added a "My cart" manifest shortcut to /cart so installed users can reopen their cart directly and keep their saved item notes (ce-cart-${user.uid} in localStorage).