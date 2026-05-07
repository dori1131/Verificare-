## 2024-05-07 - [Trusted Types Integration Crash]
**Vulnerability:** Application crashes on DOM reset (`element.innerHTML = ''`) when strict `require-trusted-types-for 'script'` CSP is enforced alongside `trusted-types 'none'`.
**Learning:** Assigning an empty string to `innerHTML` is not an exploitable XSS risk on its own, but it violates Trusted Types policies, causing errors that break core functionality when policies are locked down.
**Prevention:** Standardize on safe DOM manipulation methods like `textContent` over unsafe sinks like `innerHTML` throughout the application to ensure full CSP compliance and prevent DOM-based XSS.
