## 2024-04-14 - Missing Content Security Policy (CSP)
**Vulnerability:** The application lacks a Content Security Policy (CSP) header or meta tag.
**Learning:** Even simple, build-less applications (vanilla JS/HTML/CSS) are susceptible to Cross-Site Scripting (XSS) if malicious scripts are injected. Without a CSP, the browser will execute any script it finds.
**Prevention:** Always implement a basic CSP (`default-src 'self'`) using a meta tag in `index.html` or via HTTP headers to restrict the sources of executable scripts and mitigate XSS risks.
