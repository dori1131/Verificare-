## 2026-07-04 - [DOM XSS Sink & Missing CSP]
**Vulnerability:** Use of innerHTML without strict Trusted Types CSP allowed potential DOM-based XSS, and missing CSP left the application vulnerable to injection.
**Learning:** Using innerHTML with an empty string throws errors under strict Trusted Types. Static applications without forms should explicitly define form-action 'none' and base-uri 'none'.
**Prevention:** Use safe DOM sinks like textContent over innerHTML and enforce a strict CSP with trusted-types 'none' and form-action 'none'.
