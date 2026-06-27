## 2026-06-27 - Trusted Types Lockdown
**Vulnerability:** Usage of unsafe DOM sinks like innerHTML (even assigning empty strings) violates strict Trusted Types CSP policies.
**Learning:** To support require-trusted-types-for 'script' and trusted-types 'none', all innerHTML usage must be replaced with safe DOM sinks like textContent.
**Prevention:** Standardize on safe DOM manipulation methods (textContent, createElement) and enforce Trusted Types via CSP.
