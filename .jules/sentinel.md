## 2026-06-20 - Enforce Strict CSP with Trusted Types Lockdown
**Vulnerability:** Application lacked a Content Security Policy (CSP), allowing potential execution of inline scripts or unintended external resources, and used unsafe 'innerHTML' sink which is susceptible to DOM-based XSS.
**Learning:** Enforcing 'require-trusted-types-for script' and 'trusted-types none' in a CSP ensures that unsafe DOM APIs like 'innerHTML' cannot be used with plain strings, neutralizing DOM XSS entirely without needing complex sanitizers.
**Prevention:** Standardize on safe DOM manipulation methods like 'textContent' and 'createElement' and explicitly define 'form-action none' and strict CSP rules on all new static applications.
