## 2024-05-25 - DOM-based XSS via innerHTML Prevention
**Vulnerability:** Use of unsafe `innerHTML` for clearing nodes in the calendar app (`script.js`), leading to potential DOM-based XSS if user input is somehow passed in the future.
**Learning:** Purely static frontend vanilla JS code must still avoid unsafe sinks.
**Prevention:** Use safer alternatives like `textContent = ''` for clearing DOM content, and enforce strict Content Security Policy.

## 2024-05-25 - Frame-busting Script Implementation and CSP Allowance
**Vulnerability:** Application is vulnerable to clickjacking as it lacked X-Frame-Options or frame-ancestors. Without a backend to set these headers, purely static sites must rely on defensive frame-busting scripts.
**Learning:** You can defensively hide the body unless `self === top`, but this requires inline scripts.
**Prevention:** Use a SHA-256 hash in `script-src` and `style-src` in the `Content-Security-Policy` meta tag to safely execute the defensive frame-busting script without enabling `'unsafe-inline'`.
