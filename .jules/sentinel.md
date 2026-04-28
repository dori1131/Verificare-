## 2026-04-28 - Unsafe DOM Manipulation
**Vulnerability:** DOM-based XSS via unsafe use of innerHTML in script.js and lack of Trusted Types enforcement.
**Learning:** Using innerHTML opens up risks to DOM XSS if any dynamic content is introduced. Enforcing trusted-types 'none' helps lock down unsafe DOM methods systemically.
**Prevention:** Always use safe DOM sinks like textContent over innerHTML, and implement strict CSP including trusted-types 'none' to enforce this behavior statically.
