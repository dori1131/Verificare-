## 2024-05-24 - DOM XSS via innerHTML Vulnerability
**Vulnerability:** Unsafe assignment to `innerHTML` in `script.js` which could potentially be leveraged for DOM-based Cross-Site Scripting (XSS).
**Learning:** Even simple string assignments to sinks like `innerHTML` pose security risks and will violate a strict Trusted Types Content Security Policy (CSP).
**Prevention:** Standardize on safe DOM manipulation methods like `textContent` over unsafe sinks like `innerHTML` and enforce a strict CSP including `require-trusted-types-for 'script'` and `trusted-types 'none'`.
