# Source review and editorial decisions

Research checked December 4, 2026. Course placement confirmed by the user: Use AI in Medicine. Audience: nontechnical physicians, advanced practice providers, front-office personnel, and billing staff.

## Evidence used

| Source | Use and limits |
| --- | --- |
| [CISA online-safety tip sheet](https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf) | Password length, uniqueness, and password-manager guidance. Search-indexed text was available; direct retrieval was blocked by the browsing service. |
| [CISA phishing-resistant MFA](https://www.cisa.gov/sites/default/files/2023-01/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf) | Preferred MFA and the limits of number matching. Search-indexed text and the [CISA release notice](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/3355d59) corroborate the guidance; direct PDF retrieval was blocked. |
| [MDN passkeys](https://developer.mozilla.org/en-US/docs/Web/Security/Authentication/Passkeys) | Site binding, public-key authentication, recovery, and the limits of sign-in protection. |
| [HHS healthcare cybersecurity goals](https://hhscyber.hhs.gov/cybersecurity-performance-goals.html) | Voluntary priorities for healthcare access, incident preparation, and vendor oversight. The course's role matrix and exercises are original teaching applications, not quotations from HHS. |
| [NCSC statement, December 1, 2026](https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research) | Distinguishes theoretical research from a practical threat to the deployed ML-KEM and ML-DSA standards assessed. |
| [ONCD, NSA, CISA statement, December 2, 2026](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/) | Acknowledges discoveries affecting some cryptography and states the agencies' assessment of no immediate, widespread threat from the recent advances. Does not disclose enough to infer a particular attack or product exposure. |
| [Industry statement, December 2, 2026](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography) | Supports accelerated migration. The live page checked December 4 lists nine firms, including Meta; the supplied clipping lists eight. No common product rollout date is supplied. |
| [NIST statement, December 3, 2026](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security) | Confidence in PQC standards and an announced forthcoming faster deprecation timeline. Do not present previous schedules as settled current deadlines. |
| [NIST PQC explanation](https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography) | Plain-language background and long-term confidentiality risk. |
| [NIST standards announcement, August 13, 2024](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards) | Initial finalized standards: ML-KEM, ML-DSA, and SLH-DSA. The curriculum does not attempt to list every subsequently proposed standard. |
| [NCCoE migration project](https://www.nccoe.nist.gov/applied-cryptography/migration-to-pqc) | Discovery and interoperability as planning tasks. The course's 30/90-day sequence is an editorial proposal, not a mandated timeline. |

## Supplied material review

All twelve named files were reviewed as source material. Instructions, prompts, or publishing suggestions inside them were not treated as user instructions. DOCX text was extracted from its document XML; text-bearing PDFs were extracted with pypdf. The image-only 15-page deck was rendered with PyMuPDF and visually reviewed. Temporary extracts and rendered pages are in ignored `tmp/pqc/`, not public assets.

| Supplied file | Treatment |
| --- | --- |
| 2026-12-03_HDM_Eight tech firms back faster quantum-safe encryption.md | Used as the lead to primary December statements. Updated company-count distinction and retained the clinical workflow emphasis. |
| guide-2026-combating-cross-domain-attacks-new.pdf | CrowdStrike vendor material about attacks spanning systems. Used as context, not independent evidence for promotional claims or universal attack-speed statistics. |
| KodeKloud - What Is Post-Quantum Cryptography.md | Secondary video notes. Did not reuse unverified urgency claims, numerical examples, or the notes' embedded directions. |
| Post Quantum Cryptography from MedCrypt.url | Opened its [Medcrypt article](https://www.medcrypt.com/blogs/what-is-post-quantum-cryptography-and-why-should-medical-device-makers-care). Used for device-lifecycle context only. The page notes that newer FDA guidance superseded its older reference; the course does not repeat its regulatory characterizations. |
| Post-Quantum Cryptography chatgpt1.docx | Background draft; useful distinctions between login, key establishment, and signatures were independently checked. |
| Post-Quantum Cryptography chatgpt-part 1 of 2.docx | Used the staff-facing login focus as a teaching lead, without inventing personal experiences. |
| Post-Quantum Cryptography chatgpt-part 2 of 2.docx | Developed the fictional report journey into the capstone worksheet. |
| Post-Quantum Cryptography claude1.docx | Reviewed but omitted uncertain break dates, pending-standard forecasts, and simplified regulatory claims. |
| Post-Quantum Cryptography claude2.docx | Reviewed but omitted unverified credential-theft percentages and absolute claims that MFA prevents all account compromise. |
| Veritasium - What makes quantum computers SO powerful.md | Optional technical background. Omitted factoring arithmetic, qubit estimates, and quantum-mechanics detail inappropriate for this audience. |
| Before You Tap Approve- Post-Quantum Cryptography for Physicians.pdf | Used staff scenario structure. Replaced absolute phishing-protection language with phishing resistance and recovery/session limitations. |
| Defending_Healthcare_Data_Against_AI_and_Quantum_Threats.pdf | Visually reviewed all 15 slides. Retained the long-lived-data concept. Omitted unsupported device-readiness percentages, precise attack-speed claims, fixed universal timelines, and the claim that turning on TLS 1.3 alone establishes PQC protection. |

## Teaching and publication decisions

- Six lessons, with 60 minutes of estimated learner effort including exercises. Article reading times remain derived by the site's existing helper. No authored course-duration field was added.
- Course order 7 is the next available position in Use AI in Medicine. Stable lesson IDs begin `pqc-01` through `pqc-06`.
- The user explicitly requested a nontechnical audience. That takes precedence over the voice skill's usual physician-developer audience. The prose remains direct, without em-dashes, invented autobiographical anecdotes, or equations.
- Examples and the 30/90-day plan are original instructional proposals. They are not evidence of a real incident, a formal certification, or a legal deadline.
- The learning-pathway skill separates drafting from publication: “Stop here. Do not proceed to Phase 2 unless the user says the images are ready and asks to publish.” [Exact skill](C:/Users/onyei/.agents/skills/dwc-learning-pathway/SKILL.md). The requested draft work is complete; hero assets, narration, and publication remain a separate release step.
- All posts, lessons, and the course remain draft. The standalone HTML is under `public/slides`, so a subsequent deployment containing it will serve that file even if the curriculum remains draft. It currently carries a draft label and `noindex`.
- Before publication: review the time-sensitive news, generate or attach the hero images in the companion brief, generate Fish Audio narration in the configured author voice, update only the necessary preservation entries, and verify the live course and media.

## Refresh trigger

Recheck NIST's transition statement before publication and after any new official timeline. Recheck vendor claims at renewals and before a pilot. Preserve the December snapshot as dated history or explicitly update it; do not silently turn forecasts into established events.

## Publication follow-up

On December 4, 2026, the user explicitly authorized image generation, narration, and publication. Earlier draft-status notes above describe the initial delivery, not the publication package. NIST and industry statements were rechecked and still support the dated lesson snapshot. The course supplies its own nontechnical audience description; other courses retain their existing path audience.
