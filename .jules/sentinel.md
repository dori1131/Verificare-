## 2024-04-14 - Missing Content Security Policy (CSP)
**Vulnerability:** The application lacks a Content Security Policy (CSP) header or meta tag.
**Learning:** Even simple, build-less applications (vanilla JS/HTML/CSS) are susceptible to Cross-Site Scripting (XSS) if malicious scripts are injected. Without a CSP, the browser will execute any script it finds.
**Prevention:** Always implement a basic CSP (`default-src 'self'`) using a meta tag in `index.html` or via HTTP headers to restrict the sources of executable scripts and mitigate XSS risks.

## 2024-04-16 - Trusted Types for DOM XSS Prevention
**Vulnerability:** Even with a basic CSP, applications manipulating the DOM (like dynamically rendering the calendar) are theoretically susceptible to DOM-based XSS if user input ever reaches sinks like `innerHTML`. While the current code uses `textContent` safely, defense-in-depth is lacking.
**Learning:** Adding `require-trusted-types-for 'script'` to the CSP forces the browser to reject dangerous string assignments to DOM sinks (like `innerHTML` or `document.write`). It ensures that only specifically trusted objects can be used, fundamentally breaking DOM XSS vectors at the browser level.
**Prevention:** Incorporate `require-trusted-types-for 'script'` alongside `object-src 'none'` and `base-uri 'none'` in standard CSP templates for all vanilla JS projects to proactively eliminate entire classes of DOM XSS.

## 2026-04-17 - Missing Clickjacking Protection in Static Sites
**Vulnerability:** The static HTML application was susceptible to Clickjacking (UI redressing) as it lacked any mechanism to prevent being embedded in an iframe on a malicious third-party site.
**Learning:** In purely static environments (like basic python static servers or S3 buckets without custom routing) where we cannot set HTTP headers like `X-Frame-Options` or `Content-Security-Policy: frame-ancestors`, we must rely on client-side frame-busting scripts. The standard OWASP snippet uses CSS to hide the body by default, and a script to reveal it only if `self === top`, or otherwise navigate the top window to the frame's URL. We must remember to include `'unsafe-inline'` in the `default-src` or `script-src` / `style-src` of the CSP to allow this defensive snippet to run, but this is an acceptable tradeoff when headers aren't available.
**Prevention:** For static sites lacking server-side header control, always include the OWASP standard frame-busting CSS and JS snippet in the `<head>` of the `index.html` to prevent clickjacking.
