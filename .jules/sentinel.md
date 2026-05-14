## 2026-05-14 - Strict Trusted Types CSP lockdown
**Vulnerability:** DOM XSS potential via unsafe assignments like innerHTML.
**Learning:** Using innerHTML='' is unsafe when require-trusted-types-for 'script' is enforced.
**Prevention:** Use safe DOM manipulation like textContent='' instead of innerHTML.
