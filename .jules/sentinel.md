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

## 2026-04-19 - Replacing 'unsafe-inline' with Hashes in Static Site CSP
**Vulnerability:** The application's Content Security Policy (CSP) used `'unsafe-inline'` to allow the execution of an anti-clickjacking frame-busting snippet. While sometimes necessary when headers cannot be set, `'unsafe-inline'` completely nullifies the primary XSS protection benefits of a CSP, as it allows *any* injected inline script to execute.
**Learning:** For static sites with inline scripts/styles (like anti-clickjacking defense) that cannot use nonces due to the lack of dynamic rendering, we can compute the SHA-256 hashes of the exact inline scripts and styles and add those specific hashes to the `script-src` and `style-src` directives. This allows the required defensive scripts to run while maintaining strict protection against unauthorized injected inline scripts.
**Prevention:** Never use `'unsafe-inline'` if an alternative exists. In static applications requiring inline scripts, use CSP hashes to whitelist only the specific scripts and styles necessary for the application's security and functionality.

## 2026-04-20 - Locking down Trusted Types Policy Creation
**Vulnerability:** The application enforced Trusted Types via `require-trusted-types-for 'script'`, but omitted the `trusted-types` directive. This allows any script to create a Trusted Types policy and potentially spoof trusted objects, bypassing the intended DOM XSS protections.
**Learning:** For defense-in-depth, relying only on `require-trusted-types-for` is insufficient if policy creation isn't also restricted. Since this application relies entirely on safe DOM manipulation methods (like `textContent`) and doesn't need to assign to dangerous sinks like `innerHTML`, no Trusted Types policies need to be created at all. We can completely lock this down using `trusted-types 'none'`.
**Prevention:** Always pair `require-trusted-types-for 'script'` with a restrictive `trusted-types` directive. If an application requires zero policies, use `trusted-types 'none'` to completely eliminate the risk of policy spoofing.

## 2026-04-21 - Form-action CSP Gotcha
**Vulnerability:** The application's Content Security Policy lacked a `form-action` directive.
**Learning:** The `form-action` directive does not fall back to `default-src`. This means that even with `default-src 'none'` or `default-src 'self'`, an attacker could potentially inject a form and exfiltrate data to an external domain.
**Prevention:** Always explicitly include `form-action 'none'` in your CSP for applications that do not use forms. For applications that do use forms, explicitly define the allowed destinations.
