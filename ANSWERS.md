# Fellowship Assessment Answers

### 1. How to run
This project is built with Vanilla HTML, CSS, and JS with zero dependencies. 
To run it on a fresh machine, simply open the `index.html` file in any modern web browser (double-click the file). 
Alternatively, if you have Node.js installed, you can serve it by navigating to the directory in your terminal and running `npx serve .`, then visiting the provided local URL. No `npm install` is required.

### 2. Stack & design choices
**Stack**: I chose **Vanilla HTML, CSS, and JavaScript**. For a single-screen application with straightforward state (bill amount, tip percentage, people count), pulling in a framework like React or Vue adds unnecessary overhead. Vanilla JS is incredibly fast, perfectly suited for this scope, and demonstrates strong fundamental engineering skills in DOM manipulation and event handling.

**Design Choices**:
1. **Glassmorphism Dark Mode Aesthetic**: I implemented a sleek, modern dark mode with translucent backgrounds (`backdrop-filter: blur(12px)`) and subtle gradient hints in the body background. This choice was made because a tip calculator is a utility app; it should feel premium and unobtrusive. The deep slate background with teal (`#2dd4bf`) accents reduces eye strain while drawing immediate attention to the active inputs and final results.
2. **Two-Column Layout on Desktop**: I made the calculator a single column on mobile, but specifically used CSS Grid (`grid-template-columns: 1fr 1fr;`) on screens `768px` and wider to place the inputs on the left and the results panel on the right. This prevents vertical scrolling on desktop monitors, allowing users to see their inputs and the live-updating results simultaneously side-by-side.

### 3. Responsive & accessibility
**Responsiveness**: The app scales seamlessly from a 360px-wide phone (where inputs stack vertically above the results panel with a 1-column layout) to a 1440px laptop (where it transitions into a 2-column layout using CSS Grid). The tip percentage preset buttons reflow from a 2-column grid on tiny screens to a 3-column grid on wider mobile screens (`min-width: 480px`).

**Accessibility**:
- **Handled**: I implemented `aria-live="polite"` on all error message spans. This ensures that when a user types an invalid input (e.g., a negative bill amount), screen readers will gracefully announce the error message ("Must be > 0") dynamically without requiring page reload or focus loss. I also ensured all interactive elements (inputs, buttons) have clear `:focus-visible` outlines using a translucent teal `box-shadow` for keyboard navigation.
- **Skipped**: I knowingly skipped adding full localization (i18n) for currency symbols and number formatting (e.g., swapping `.` for `,` in European regions). While this is an accessibility consideration for international users, it requires a significantly more complex setup (using `Intl.NumberFormat` dynamically based on browser locale) which was out of scope for the core requirements of this specific bill splitter assignment. The app defaults to US formatting ( `$0.00` ).

### 4. AI usage
I utilized an AI coding assistant (Google Gemini) during this project:
- **What I asked**: I asked it to help scaffold the boilerplate HTML structure and the CSS variables for a "premium dark mode glassmorphism theme".
- **What it gave me**: It provided the initial HTML structure, semantic tags, and the CSS for the translucent backdrop filters and color hex codes.
- **What I changed**: The AI initially gave me standard `input type="number"` fields. However, number inputs in browsers have default up/down arrows (spin buttons) that look clunky and interfere with clean UI. I manually intervened and added specific webkit and moz CSS rules (`::-webkit-inner-spin-button { -webkit-appearance: none; }` and `-moz-appearance: textfield;`) to hide these arrows, ensuring a much cleaner, app-like look for numerical entry.

### 5. Rounding policy
**Policy: Round Up to the Nearest Cent (`Math.ceil`)**
When a bill cannot be divided cleanly (e.g., $10.00 divided by 3 people is $3.333...), the mathematically standard rounding would result in $3.33 each, leaving a total of $9.99 paid ($0.01 short of the restaurant's bill).
I chose to round **up** the per-person amounts to the nearest cent using `Math.ceil(amount * 100) / 100`. 
**Why**: In a real-world restaurant scenario, the group must never underpay the establishment. It is always better for the group to overpay by 1 or 2 cents combined than to leave the waiter short on the final checkout.

### 6. Honest gap
One thing that isn't polished enough is the **Custom Tip Input behavior on mobile devices**. Right now, it's just a standard number input. On some mobile keyboards, entering decimals or navigating quickly between the presets and the custom field can feel slightly disjointed.
**With another day to fix it**, I would implement a custom numpad specifically for the mobile web experience (intercepting touches and avoiding the native OS keyboard entirely for this specific field). This would guarantee that the mobile keyboard never covers the results panel and provides a perfectly uniform experience across iOS and Android.
