## 2026-05-12 - DOM XSS & CSP Lockdown
**Vulnerability:** Unsafe assignment to innerHTML (`datesElement.innerHTML = '';`) and missing Content Security Policy.
**Learning:** Even emptying an element with innerHTML is blocked by strict CSP (`require-trusted-types-for 'script'`), causing functional breakage if unsafe sinks aren't removed.
**Prevention:** Always use safe DOM manipulation methods like `textContent` and enforce a strict CSP (`trusted-types 'none'`) to prevent DOM-based XSS.
