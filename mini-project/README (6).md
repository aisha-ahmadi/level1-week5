# Sunny Sip Story Workshop

This folder is Assignment 2, worth 5 points. Complete it independently using Week 5's taught concepts. It shares a repository with the three daily exercises, but it is a different page with its own content, code, tests, and explanation.

## My plan

- Fictional event and intended visitor: Sunny Sip Story Workshop is a fictional community workshop for young storytellers and families.
- User story: As someone considering the workshop, I want to switch between the event summary and preparation details so I can quickly decide what to know before attending.
- Exact initial summary message: "Saturday at 10 AM in the Sunny Room. All ages are welcome."
- Exact preparation-details message: "Bring a pencil and notebook. A parent or caregiver should stay nearby; no registration or materials are required."

## Build checklist

1. Complete `index.html` with a meaningful document title, header/main/footer, one `h1`, and at least two useful sections with `h2` headings. Give the visitor enough information to understand your event.
2. Add a native `button` with `type="button"`, a readable action label, and a unique ID. Add a paragraph with its own unique ID and `aria-live="polite"`. Put your summary in this paragraph's initial HTML.
3. Keep the local stylesheet link. Link `script.js` as an external script using `defer` in the document head.
4. Complete `style.css` with readable typography, spacing, and a flexible layout. Around 320px wide the content must remain readable without horizontal scrolling. Keep keyboard focus visible on the button.
5. In `script.js`, select the button and message paragraph using `document.querySelector`. Create a Boolean that means “details selected” and starts in the summary state.
6. Write a named function with one Boolean parameter that returns your selected message using `if/else`.
7. Register a `click` listener using `addEventListener`. In it, change the Boolean and update the paragraph's `textContent` with your function's return value.
8. Save and open this page in the browser. Confirm summary on load, details after one activation, and the same summary after the next activation. Check keyboard access, layout, and the browser Console.
9. Complete [TESTS.md](TESTS.md), then your explanation below. Review your changes, commit meaningful progress, push, and check that GitHub has the final files.

Keep the feature small. Forms, visitor input, arrays, external services, saved registrations, and deployment are not required.

## How to open and test my page

I opened `/Users/aishaahmadi/Level1-Week5/mini-project/index (2).html` in Finder and opened it in my browser. I saved source changes in VS Code and refreshed the browser after each change.

## My explanation

- What my HTML provides: It provides the document title, header, introduction, two useful sections, native details button, live message paragraph, footer, stylesheet link, and deferred JavaScript link.
- What my CSS provides: It provides warm yellow tones, readable text, spacing, flexible sections, a full-width narrow-screen button, and a visible keyboard-focus outline.
- What my JavaScript provides: It stores the selected state, returns the correct message from `if/else`, and updates the paragraph and button text after each click.
- My button ID, paragraph ID, Boolean variable, and function name: The button ID is `details-button`; the paragraph ID is `workshop-message`; the Boolean is `detailsSelected`; and the function is `getWorkshopMessage(isDetailed)`.
- One activation, traced from the event through the state change and return value to the visible message: The click listener runs, flips `detailsSelected` from `false` to `true`, passes `true` to `getWorkshopMessage`, receives the preparation-details string, and assigns it to `workshopMessage.textContent`.
- One specific decision or problem, and how I checked it: I used a yellow, flexible layout so the workshop content remained readable at 320px; I checked this by resizing the viewport and looking for horizontal scrolling.
- Any unfinished work or assistance to acknowledge: All required code and testing were completed without unfinished work.

## Final check

Replace the remaining TODOs, complete the test record, push the final files, and confirm that the public repository root contains this `mini-project/` folder.
