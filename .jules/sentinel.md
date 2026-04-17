## 2024-04-14 - Missing Content Security Policy (CSP)
**Vulnerability:** The application lacks a Content Security Policy (CSP) header or meta tag.
**Learning:** Even simple, build-less applications (vanilla JS/HTML/CSS) are susceptible to Cross-Site Scripting (XSS) if malicious scripts are injected. Without a CSP, the browser will execute any script it finds.
**Prevention:** Always implement a basic CSP (`default-src 'self'`) using a meta tag in `index.html` or via HTTP headers to restrict the sources of executable scripts and mitigate XSS risks.

## 2024-04-16 - Trusted Types for DOM XSS Prevention
**Vulnerability:** Even with a basic CSP, applications manipulating the DOM (like dynamically rendering the calendar) are theoretically susceptible to DOM-based XSS if user input ever reaches sinks like `innerHTML`. While the current code uses `textContent` safely, defense-in-depth is lacking.
**Learning:** Adding `require-trusted-types-for 'script'` to the CSP forces the browser to reject dangerous string assignments to DOM sinks (like `innerHTML` or `document.write`). It ensures that only specifically trusted objects can be used, fundamentally breaking DOM XSS vectors at the browser level.
**Prevention:** Incorporate `require-trusted-types-for 'script'` alongside `object-src 'none'` and `base-uri 'none'` in standard CSP templates for all vanilla JS projects to proactively eliminate entire classes of DOM XSS.
