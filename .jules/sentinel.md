## 2026-05-09 - DOM XSS Prevention with Trusted Types
**Vulnerability:** Use of innerHTML which violates strict CSP and Trusted Types requirements.
**Learning:** Assigning even an empty string to innerHTML fails under require-trusted-types-for 'script' policy.
**Prevention:** Use safer DOM properties like textContent for elements that do not require parsing HTML.
