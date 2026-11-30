# Day 23 test record

Record actual observations after testing your own page. If you find a problem, record the repair and repeat the affected check. Leave “Not yet tested” until you really run the check.

| Check | Expected behavior | Actual observation | Repair and retest, if needed |
| --- | --- | --- | --- |
| Initial load/reload | The first message is visible. | The initial message “Meet at 3 PM. Bring a cup and a notebook.” appeared on reload. | — |
| First activation | The alternate useful message appears. | Clicking or keyboard activation changed the text to the longer meeting-details message. | — |
| Second activation | The exact first message returns. | Activating the button again restored “Meet at 3 PM. Bring a cup and a notebook.” | — |
| Keyboard Tab | The button receives visibly indicated focus. | Pressing Tab moved the visible focus to the button. | — |
| Keyboard Enter | The focused button switches the message. | When the button was focused, pressing Enter changed the message to the alternate meeting-details text. | — |
| Keyboard Space | The focused button switches the message. | With the button focused, pressing Space switched the message to the alternate meeting-details text. | — |
| Narrow width around 320px | Text and button remain usable without horizontal scrolling. | At 320px, the text and button remained readable and there was no horizontal scrolling. | — |
| Browser Console | Reload and both states produce no uncaught JavaScript error. | The Console showed no uncaught JavaScript errors during reload and both states. | — |

- Date and browser used: 11/28/26; Safari
- Exact initial and alternate messages I verified: Initial: "Meet at 3 PM. Bring a cup and a notebook." Alternate: "The club meets for 30 minutes. Check with an adult, bring water, and wash cups after the pretend taste test." Verified.
- One conclusion from these tests: The two-state button works and the page remains usable at 320px.
