## 2026-07-02 - Trusted Types and innerHTML
**Vulnerability:** Assigning an empty string to innerHTML throws errors under strict require-trusted-types-for 'script' CSP.
**Learning:** Even seemingly safe assignments like innerHTML = '' are blocked by Trusted Types lockdown to prevent DOM XSS.
**Prevention:** Standardize on safe DOM manipulation methods like textContent over unsafe sinks like innerHTML.
