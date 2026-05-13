## 2026-05-13 - Enforce Trusted Types to Prevent DOM XSS
**Vulnerability:** The application used an unsafe DOM sink (`innerHTML`) without a strict Content Security Policy (CSP), creating a risk for DOM-based XSS.
**Learning:** Assigning an empty string to `innerHTML` is not exploitable on its own, but enforcing a strict CSP requires mitigating all unsafe sinks to prevent future policy violations.
**Prevention:** Apply a strict CSP with `require-trusted-types-for 'script'; trusted-types 'none';` and use safe alternatives like `textContent`.
