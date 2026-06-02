## 2026-06-02 - Prevent DOM XSS with Trusted Types Lockdown
**Vulnerability:** The application used innerHTML which is an unsafe sink, and lacked a strict Content Security Policy.
**Learning:** Enforcing require-trusted-types-for 'script' and trusted-types 'none' prevents the use of innerHTML entirely, mitigating DOM XSS risks.
**Prevention:** Use safe DOM manipulation methods like textContent and createElement instead of innerHTML.
