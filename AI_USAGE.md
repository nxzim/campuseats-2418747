# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s):
- What I asked for: I uploaded the lab checklist and asked Gemini to explain all the components of part B
- What I kept, changed or rejected, and why: I kept everything and tested on comments using CTRL + /
- One thing the AI got wrong and how I fixed it: none just explaination

## Week 2
- Tool(s): copilot in vscode
- What I asked for:
How to pass onAdd from App.jsx through MenuList.jsx down to MenuItemCard.jsx.

Explanations on handling vendor switching using selectedVendorId state.

How to update the cart array immutably without using cart.push().
- What I kept, changed or rejected, and why:
Kept: Using an updater callback setCart((prev) => [...prev, item]) to ensure immutable state updates.

Kept: Passing callback handlers as props so child components can notify App.jsx.

Rejected: An early suggestion to store duplicate items as separate entries in state without quantity tracking, because Week 3 would require quantities.
- One thing the AI got wrong and how I fixed it:
The AI suggested binding onClick={onAdd(item)} directly on the button in MenuItemCard, which triggered the function immediately upon rendering instead of waiting for a click. I fixed it by wrapping it in an arrow function: onClick={() => onAdd(item)}.

## Week 3
- Tool(s): Copilot in VS Code, Gemini

- What I asked for:

How cart.reduce() works to calculate total prices and cart badge counts without storing them in state.

Writing validation logic for the checkout form (checking Mahallah selection and pickup time between 07:00 and 22:00).

Clarification on why setLastOrder({ ...details, total }) uses the spread operator.

How to implement feature 7 (Order notes per item) using a controlled <textarea> in CartItem.jsx and lifting note updates back up to App.jsx.

Debugging why the note <textarea> could not be typed into.

- What I kept, changed or rejected, and why:

Kept: Deriving cartCount and total using .reduce() instead of introducing redundant state variables.

Kept: The controlled input pattern (value and onChange) for both the checkout form and the item note textarea.

Changed: Modified the cart line structure to { item, qty, note: '' } so notes are tracked per line rather than in a separate object.

- One thing the AI got wrong and how I fixed it:

When typing into the note box, the input was completely frozen. The AI's initial snippet did not pass the note update handler down through all layers of props (App.jsx -> CartPage.jsx -> CartItem.jsx), breaking the controlled input loop. I fixed it by explicitly adding onUpdateNote to the props of CartPage and CartItem, and ensuring onChange used capital C.

## Week 4

Tool(s): Copilot in VS Code, Gemini

- What I asked for:

How to refactor the entire app from local state switching to React Router (react-router) with <Routes>, dynamic route /vendor/:id, and layout nesting via <Outlet />.

How to extract cart state, totals, and methods into a centralized CartProvider using the Context API to eliminate prop drilling.

How to write custom hooks (useLocalStorage for cart and order persistence, useVendors for data fetching with AbortController, and useCart).

How to advance Feature 7 (Order notes): persisting item notes within each placed order object and rendering them in OrdersPage.jsx.

Debugging why OrdersPage rendered "No orders placed yet" even after checkout, and why the Cart navigation item was duplicated in the header.

- What I kept, changed or rejected, and why:

Kept: All custom hooks (useLocalStorage, useVendors, useCart) to isolate side effects and state persistence away from page components.

Kept: Programmatic redirect using useNavigate('/orders') inside CartPage.jsx immediately after placeOrder(details) is executed.

Changed: Refactored OrdersPage.jsx destructuring from { order } to { orders } to match the exact context value exposed by CartProvider.

Rejected: Outdated import snippets referencing react-router-dom; kept clean modern imports from react-router per the lab specifications.

- One thing the AI got wrong and how I fixed it:

In OrdersPage.jsx, the generated boilerplate destructured const { order } = useCart(), but CartProvider.jsx actually provided orders (plural). Because order was undefined, placed orders were never rendered. I fixed this by changing the variable name to orders and mapping over each order's snapshot items array to render line notes properly.

## Week 5

Tool(s): Copilot in VS Code, Gemini

- What I asked for:

AuthProvider, ProtectedRoute, LoginPage / RegisterPage, fixing the Header fragment, and scoping cart/order persistence per user UID for Feature 7.

- What I kept, changed or rejected, and why:

Kept onAuthStateChanged cleanup, InnerCartProvider key scoping per UID, and useAuth() check in CartItem.jsx; rejected outdated 'react-router-dom' imports in favor of 'react-router'.

- One thing the AI got wrong and how I fixed it:

An unclosed JSX fragment (<>) in Header.jsx caused a syntax error when wrapping the greeting and logout button; fixed by adding the opening <>.

## Week 6

- Tool used: Gemini (Guided Learning)

- What I asked for:

  - Wiring `defaultName` into `CheckoutForm.jsx` and refactoring `CartPage.jsx` to call `placeOrders`, clear the cart, and display Firebase error alerts.
  - Debugging a function-naming mismatch (`addToCart` vs. `addItem`) in `CartProvider.jsx` and fixing a syntax/import issue in `OrdersPage.jsx`.
  - Implementing Firestore `updateDoc` / `deleteDoc` actions (`OrderActions.jsx`) and updating `placeOrders` in `src/services/orders.js` to save per-item `note` fields (`note: note ?? ''`).

- How I verified and adapted the output:

  - Tested adding items with and without notes to the cart, placing orders, and verifying live updates in both `/orders` and the Firebase Console (`orders` collection).
  - Kept my existing `CartProvider` function names (`addToCart`) and `CheckoutForm` validation logic intact while integrating the Firestore service calls.

## Week 7 — Roles, Vendor Dashboard & Firestore Security Rules

- AI Tool Used: Google Gemini

- Tasks & Assistance:

Reviewed my firestore.rules structure for users/{uid}, vendors/{vendorId}, vendors/{vendorId}/menu/{itemId}, and orders/{orderId} to ensure students cannot self-promote their role, edit vendor menus, or change an order's status.

Clarified how storing vendorOwnerUid on each order document lets security rules authorise the shop owner directly without extra get() reads.

Used AI to double-check test scenarios for the Firebase Console Rules Playground (allowed vs. denied requests).

- Verification & Changes Made:

Published firestore.rules to my Firebase project (campuseats-2418747) and tested every rule manually in the Rules Playground (confirming allowed vendor/student requests pass and unauthorised menu edits or status changes are denied).

Verified in the running app that signed-in students, vendors, and admins only see and mutate data allowed by their role (RoleRoute, DashboardPage, AdminPage).

## Week 8 — Performance, Vitest Testing, Firebase Hosting & M2 Report

- AI Tool Used: Google Gemini

- Tasks & Assistance:

Reviewed refactoring CheckoutForm.jsx to extract validateCheckout into src/validation.js so it could be unit-tested cleanly.

Troubleshot a failing component test in src/__tests__/MenuItemCard.test.jsx (Error: useCart must be used within a CartProvider), and discussed why mocking useCart with vi.mock isolates MenuItemCard instead of mounting real CartProvider/AuthProvider Firebase contexts.

Clarified the Firebase CLI firebase init hosting prompts (including skipping the optional Firebase Agent Skills setup) and verified the firebase.json SPA rewrite configuration and .gitignore entry for .firebase/.

Assisted with structuring the M2 report template and generating the Mermaid data-model diagram (Figure 2.0).

- Verification & Changes Made:

Ran npm run test:run locally after updating MenuItemCard.test.jsx to confirm all 3 test files (8 tests) pass.

Performed a mutation check by temporarily changing '07:00' to '09:00' in src/validation.js, which revealed that my existing tests didn't cover the morning opening-hour boundary—then restored '07:00'.

Deployed the production build via npm run deploy and manually verified https://campuseats-2418747.web.app/ and the /orders deep link (confirming it loads the SPA and redirects signed-out users to /login instead of returning a 404).

## Week 9

Tool(s): Google Gemini

What I asked for: I uploaded the Lab 9 sheet, icon how-to, and PWA overview PDFs and asked for a step-by-step guide, separate Git commit messages for B1–B6, and help troubleshooting a fatal: pathspec 'public/icons/' did not match any files error during Step B1.

What I kept, changed or rejected, and why: I kept the manifest, hand-written public/sw.js (including the fixes for the PDF typos: ../hooks/useInstallPrompt.js, .install-btn, and moving return response outside if (response.ok)), src/registerSW.js, useInstallPrompt.js, firebase.json no-cache header, and the Digit 7 "My cart" shortcut. I also asked to split the commits into separate B1–B6 steps instead of one combined commit.

One thing the AI got wrong and how I fixed it: The initial guide grouped Steps B1–B4 into a single commit and assumed the icons/ folder was already inside public/icons/. I split the commits per section, and when Git returned pathspec 'public/icons/' did not match any files, I moved icons/ from the project root into public\icons with Move-Item icons public\icons before re-running the B1 commit.