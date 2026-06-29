## 2026-06-28 - Prevent DOM XSS via Trusted Types Lockdown
**Vulnerability:** The application was missing a Content Security Policy (CSP) and used the innerHTML sink, which could potentially be exploited for DOM-based Cross-Site Scripting (XSS).
**Learning:** Even safe assignments like innerHTML = '' will throw errors when a strict require-trusted-types-for 'script' CSP is enforced, as Trusted Types block all string assignments to potentially dangerous sinks.
**Prevention:** Enforce a strict CSP with trusted-types 'none' to block policy creation, and standardize on safe DOM manipulation methods like textContent over unsafe sinks like innerHTML.
