## 2026-06-14 - Enforce Strict CSP and Trusted Types
**Vulnerability:** Missing Content Security Policy allows execution of untrusted scripts and unrestricted DOM manipulation via insecure sinks like innerHTML.
**Learning:** Even static applications without inline scripts can be vulnerable if a sink like innerHTML is used and an attacker finds a way to inject content. Trusted Types lock down DOM manipulation to safe sinks.
**Prevention:** Enforce strict CSP with 'default-src \'self\'', 'form-action \'none\'', 'require-trusted-types-for \'script\'', and 'trusted-types \'none\'', and use safe DOM manipulation methods like textContent.
