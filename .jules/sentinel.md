## 2026-06-09 - [Trusted Types CSP Lockdown and DOM XSS Fix]
**Vulnerability:** Use of innerHTML and lack of strict Content Security Policy with Trusted Types.
**Learning:** Emptying innerHTML with string is not secure under strict Trusted Types CSP and throws errors.
**Prevention:** Use textContent for DOM manipulation and enforce default-src 'self', form-action 'none', and require-trusted-types-for 'script' CSP header.
