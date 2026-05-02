
## 2024-10-24 - [DOM XSS via innerHTML and Trusted Types Lockdown]
**Vulnerability:** Use of innerHTML for clearing the calendar grid creates a potential DOM-based XSS sink, compounded by the lack of Trusted Types enforcement.
**Learning:** Even simple operations like emptying an element using innerHTML can be risky. Enforcing Trusted Types with a strict CSP (`require-trusted-types-for 'script'; trusted-types 'none';`) provides robust defense-in-depth by preventing any unsafe DOM assignment.
**Prevention:** Standardize on safe DOM methods like `textContent` and explicitly lock down Trusted Types in the CSP.
