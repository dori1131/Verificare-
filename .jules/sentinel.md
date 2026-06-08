## 2026-06-08 - CSP Trusted Types Lockdown
**Vulnerability:** Missing Content Security Policy and unsafe DOM sinks (innerHTML).
**Learning:** Even safe assignments like innerHTML = '' violate strict Trusted Types policies. Using safe alternatives like textContent is necessary for CSP compliance.
**Prevention:** Enforce strict CSP with require-trusted-types-for 'script' and trusted-types 'none', and standardize on safe DOM manipulation APIs.
