## 2026-06-11 - CSP Trusted Types Lockdown
**Vulnerability:** innerHTML allows potential DOM XSS.
**Learning:** Clearing via innerHTML='' breaks under strict require-trusted-types-for 'script' CSP without trusted types policies.
**Prevention:** Use textContent='' and lock down CSP with trusted-types 'none' for applications without dynamic script needs.
