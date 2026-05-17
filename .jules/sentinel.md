## 2026-05-17 - Prevent DOM-based XSS with Strict CSP and Trusted Types
**Vulnerability:** The application used an unsafe DOM sink (`innerHTML = ''`) to clear dates, creating a potential DOM-based XSS vector if any user input or third-party data reached this point. There was no Content Security Policy in place.
**Learning:** Even safe static assignments to `innerHTML` are blocked by a strict `require-trusted-types-for 'script'` CSP. Using unsafe sinks without protection exposes the app to XSS.
**Prevention:** Always use safe DOM sinks like `textContent` for plain text/clearing, and enforce a strict CSP with `trusted-types 'none';` to completely lock down policy creation and prevent DOM XSS at the browser level.
