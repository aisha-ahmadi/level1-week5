# Day 23: A two-message interaction

Complete this separate page for Assignment 1. Use your own fictional activity and two useful messages.

## Steps

1. Complete the HTML title and page content in `index.html`.
2. Add a native `button` with `type="button"`, a readable action label, and a unique ID. Add a paragraph with a different unique ID and `aria-live="polite"`. Its initial HTML should contain your first message.
3. Link `script.js` as an external script with `defer` in the HTML head. Keep the `style.css` link and give the page readable spacing and a usable narrow layout.
4. In `script.js`, select your button and paragraph with `document.querySelector`. Declare a Boolean that tracks which message is selected.
5. Define a named function with one Boolean parameter. Use `if/else` to return the correct message string for each state. Returning a value and displaying a value are different jobs.
6. Attach a `click` listener with `addEventListener`. In it, switch the Boolean and assign the message function's returned value to the paragraph's `textContent`.
7. Save all files. Open this `index.html` in a browser, or `/day-23/` in the Codespaces forwarded preview. Do not try to run this DOM script with Node.
8. Predict and test initial text, one activation, and a second activation. The second activation must restore the exact initial message. Test the focused native button with Enter and Space. Inspect the browser Console for errors.
9. Complete [TESTS.md](TESTS.md) and the explanation below. Review Git changes, commit, push, and verify GitHub shows your final files.

## My explanation

- Fictional activity and why these two messages help a visitor: Sunny Lemonade Club is a fictional community activity. The summary tells a visitor where to start, while the details explain duration, preparation, and cleanup.
- My button ID and paragraph ID: The button ID is `details-button`, and the paragraph ID is `activity-message`.
- My Boolean variable and what each value means: `showDetails` is `false` for the short initial summary and `true` for the longer meeting details.
- My function name and the parameter it receives: `getActivityMessage(isDetailed)` receives the Boolean `isDetailed`.
- Trace one activation from event to returned message to visible result: Clicking the button runs `handleDetailsClick`, which switches `showDetails`, calls `getActivityMessage(showDetails)`, assigns the returned string to `activityMessage.textContent`, and changes the button label.
- What `defer` helps with in this page: The `defer` attribute waits to run `script.js` until the HTML has been parsed, so the DOM elements can be found safely.
- Any repair, retest, or unfinished part: No repair was needed. I retested the initial message, both button activations, keyboard behavior, 320px layout, and browser Console; no JavaScript errors appeared.

## How I opened the page

I opened `/Users/aishaahmadi/Level1-Week5/day-23/index.html` in Finder, right-clicked it, selected **Open With → Safari**, and tested the page in Safari.
