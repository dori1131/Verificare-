## 2026-05-03 - [Strict CSP Breaks DOM Sinks]
**Vulnerability:** Use of innerHTML in vanilla JS DOM manipulation
**Learning:** Enforcing require-trusted-types-for 'script' and trusted-types 'none' in a CSP causes any assignment to innerHTML to throw a TypeError, even if the assignment is just an empty string ('').
**Prevention:** Always refactor innerHTML clearing logic to textContent when implementing strict Trusted Types CSP policies to avoid breaking application functionality.
