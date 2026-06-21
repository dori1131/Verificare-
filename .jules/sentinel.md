## 2026-06-21 - DOM XSS & Trusted Types Lockdown
**Vulnerability:** Empty string assignment to innerHTML triggering strict Trusted Types CSP violations.
**Learning:** Even safe empty string assignments like element.innerHTML = '' will fail under a locked down trusted-types 'none' policy. Safe sinks must be used.
**Prevention:** Standardize on textContent for clearing DOM elements instead of innerHTML.
