# Before You Tap Approve

Complete pathway reading copy. Sources checked December 4, 2026. All scenarios are fictional.

## Lesson 1: Start with Passwords That Protect the Practice

A front-desk employee opens a payer portal. The saved password no longer works. A colleague offers the shared office login so the waiting line can keep moving.

This is a teaching scenario. The pressure is familiar: access must work while patients are waiting. I want the safer choice to be available before that moment arrives.

**Principle:** Give each person an individual account and each account a unique password.

## Make the password useful

Use a long, randomly generated password stored in the practice-approved password manager. CISA recommends at least 16 characters, uniqueness, and a password manager. If a service limits password length, ask IT to review the limitation. Do not reuse the office password somewhere else. [CISA password guidance](https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf)

A password manager stores credentials so you do not have to memorize a different secret for every portal. Protect the manager itself with its supported security controls and an approved recovery plan. A personal browser account or personal cloud vault is not automatically approved for workplace credentials.

Work email deserves attention early. It often receives password-reset messages for other systems. Protect it before treating a rarely used portal as the only problem.

## Remove the shared-login shortcut

An individual account lets the practice remove one person's access when their role changes. If a legacy portal offers only a shared account, report the limitation. The manager and vendor need an approved solution; staff should not invent one during check-in.

Lock the workstation when you leave it. Sign out of your clinical or billing session when handing the computer to another person. A strong password does not close a session you left open.

Do not place passwords, recovery codes, or patient information in a training worksheet. Protected health information, often called PHI, belongs only in the systems and communication channels the practice has approved.

## Practice: a three-account review

List the names of three systems you use: work email, the electronic health record (EHR), and a payer or scheduling portal. For each, record only whether the account is individual, whether the password is unique, and who helps with recovery. Do not record the password itself.

If you discover reuse, open the service through the normal approved route and change it using the practice's process. If you suspect someone already obtained it, report that promptly as well. A password change alone does not establish that an account is secure again.

**Check:** Your coworker needs access while your account is already open. Should you let them use it?

**Answer:** Use the approved handoff and their individual account. If access fails, contact the designated support person. Patient-care urgency belongs in the escalation process, not in a shared password.

Before the next busy clinic, know how to regain access without borrowing someone else's identity.


## Lesson 2: Before You Tap Approve: Second-Factor Authentication

Your phone asks you to approve a sign-in while you are preparing for the next patient. You did not start a sign-in. In this practice scenario, the correct first action is to deny it.

Second-factor authentication adds another kind of proof to a password. A password is something you know; a registered device or security key is something you have. Multifactor authentication, or MFA, requires proof from different categories. Two passwords do not make two factors.

**Principle:** Approve only a sign-in you initiated and recognize. Never read a login code to a caller.

## The options do not protect equally

| Sign-in option | What staff should know |
| --- | --- |
| Work-approved passkey or FIDO2 security key | Resists fake-site sign-in because authentication is bound to the legitimate site. Use when supported and approved. |
| Authenticator-app code | Adds protection, but a fake page or caller can steal the code. |
| Push notification with number matching | Reduces approval-fatigue attacks; still not phishing-resistant. |
| Text-message code | Has interception and phone-number takeover risks. Keep available MFA enabled while arranging a stronger option. |

CISA favors phishing-resistant MFA. A passkey can replace password entry and use a device PIN or biometric to unlock the credential. Its exact setup determines how authentication requirements are met. [CISA MFA guidance](https://www.cisa.gov/sites/default/files/2023-01/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf); [MDN passkey documentation](https://developer.mozilla.org/en-US/docs/Web/Security/Authentication/Passkeys)

Phishing-resistant does not mean invulnerable. Malware, a stolen signed-in session, and weak recovery processes remain concerns. A passkey also does not prove that every connection behind a portal uses post-quantum cryptography.

## Rehearse the interruption

**Unexpected prompt:** Deny it and report it through the known IT or security contact. Repeated prompts are a warning; a single unexpected prompt is not proof that your password was stolen.

**Caller requesting a code:** End the call. Use the vendor's saved support number or a trusted directory. Do not use the callback number supplied by the caller.

**Accidental approval:** Stop interacting with the request and report immediately, including the time and account involved. Follow the response team's instructions. They may need to revoke active sessions and reset credentials. Do not delay reporting while trying to repair everything yourself.

**Lost or replaced phone:** Use the recovery route arranged with IT. Do not ask a colleague to approve requests on your behalf. Store backup recovery material only where the practice permits it.

## Practice and check

In pairs, rehearse a caller saying, “I need your code to release the claim.” The response is: “I will contact support through our saved number.” Use fictional accounts and no real codes.

**Check:** Does matching the number supplied by a caller make the request safe?

**Answer:** No. Use only the sign-in you started through the approved service. A caller can relay a number from their own attempt.

Make denial and immediate reporting routine. Staff should never have to choose between reporting a mistake and keeping their job safe.


## Lesson 3: What the December 2026 Security News Means in Clinic

A headline arrives in the office group chat: major technology companies want faster changes to encryption. The next question at the billing desk is practical: can we still use the payer portal?

I would keep using approved systems and follow verified security advisories. The public announcements justify organized action. They do not, by themselves, establish that a particular practice has been breached.

**Principle:** Read the date, the issuing organization, and the scope before changing a clinical workflow.

## What was confirmed

This is a news snapshot checked on **December 4, 2026**. Recheck it before reusing the course after a major advisory.

| Date | Confirmed announcement | Meaning for a practice |
| --- | --- | --- |
| December 1 | The UK National Cyber Security Centre said the public theoretical research did not threaten the deployed ML-KEM and ML-DSA standards it assessed. | Do not discard the replacement standards based on a headline. [NCSC statement](https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research) |
| December 2 | ONCD, NSA, and CISA reported discoveries affecting some cryptography, while assessing no immediate, widespread threat from the recent advances. | Ask the security lead to review applicable advisories. This is not proof that all encrypted traffic is readable. [Federal statement](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/) |
| December 2 | Technology companies supported accelerating adoption of NIST's post-quantum standards. | Ask vendors for product-specific plans. A joint statement is not a release schedule. [Industry statement](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography) |
| December 3 | NIST reaffirmed confidence in its PQC standards and said it would issue a more aggressive retirement timeline for vulnerable methods. | Revisit migration plans; do not teach an older date as permission to wait. [NIST statement](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security) |

The supplied December 3 article named eight companies. The live industry statement checked December 4 also lists Meta, making nine: Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI, and Oracle. The practical message is accelerated preparation, not the company count.

## Keep three issues separate

**A convincing scam:** An attacker impersonates support or a colleague. Staff can interrupt this by verifying requests and protecting sign-in codes.

**AI-assisted security research:** AI can help investigate mathematical weaknesses. A theoretical finding and a practical attack are different claims. Some discoveries described by officials are not fully public; this lesson does not speculate about them.

**Future quantum attacks:** These concern a different kind of computer and the mathematical protections in some systems. Lesson 4 explains the connection without equations.

## What changes on the ground

Continue approved updates. Reject unsolicited “quantum protection” downloads. Forward credible vendor notices to your practice's named security contact. Never move patient records into a personal app to escape a frightening headline.

These statements do not establish a universal HIPAA migration deadline for every private practice. Your security and compliance leads should identify the requirements and contracts that actually apply. Our later 30- and 90-day milestones are proposed work plans, not legal deadlines.

**Check:** A vendor says, “We signed the statement, so your entire practice is quantum-safe.” Is that sufficient?

**Answer:** No. Ask which product, version, connection, and update-verification process is covered, and what remains unsupported.

Bring the news to the person responsible for the systems. Keep speculation out of patient care.


## Lesson 4: Post-Quantum Cryptography Without the Math

An imaging report moves from a machine to an archive, then to the EHR and a referring office. The report travels quickly. Its information can remain sensitive long after the equipment is replaced.

I use that journey to explain why post-quantum planning belongs in healthcare. Knowing how the report moves is more useful to this audience than memorizing an algorithm name.

**Principle:** Protect access today. Plan protection for the years the information remains sensitive.

## Three different jobs

**Authentication** checks who is trying to enter an account. Your password and second factor help with this job.

**Encryption** makes information unreadable without the right key. Systems protect information in transit and in storage. Those are separate places to inspect.

**Digital signatures** help verify origin and detect changes. For example, a device needs to check that a software update came from its manufacturer. This is not the same thing as an image of a handwritten signature.

Some public-key methods used to establish keys and verify signatures are vulnerable in principle to sufficiently capable quantum computers. **Post-quantum cryptography (PQC)** provides replacement methods designed to resist both conventional and quantum attacks. It runs on ordinary computers; a clinic does not need to buy a quantum computer. [NIST plain-language explanation](https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography)

## Why someone else's future computer matters now

“Harvest now, decrypt later” means collecting encrypted information and retaining it in the hope of decoding it later. This is a risk model, not evidence that a particular patient's record has been collected.

Consider a fictional prenatal genetic report. A new password next month cannot change the underlying genetic information. Upgrading a connection later also cannot retrieve a copy someone already captured.

Do not infer a specific break date. The arrival and capabilities of relevant hardware remain uncertain. Preparation takes time even when the date of the threat is unknown. [NIST explanation of long-term risk](https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography)

## The names you may hear

NIST finalized three initial standards in August 2024. **ML-KEM** helps systems establish a shared secret key. **ML-DSA** and **SLH-DSA** provide digital signatures. Staff do not need to choose among them; these names help practice leaders ask precise vendor questions. [NIST standards announcement](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)

Do not treat all encryption as one lock that fails at once. The public-key transition is different from replacing the symmetric encryption used to protect bulk data. Keep existing approved protections enabled while qualified teams plan changes.

## Follow the whole report

Machine → imaging archive → EHR → referring office or patient portal.

Each arrow may use a different service or connection. Each system may retain another copy. A protected browser connection says nothing by itself about the next connection, stored backups, or how the machine verifies updates.

**Practice:** Draw that journey using a fictional report. Circle the steps your team cannot explain. Ask IT or the vendor to fill those gaps; do not guess.

**Check:** Does a passkey make the full report journey post-quantum protected?

**Answer:** No. It improves sign-in protection. The surrounding connections, stored data protections, and digital signatures need their own assessment.

Know who owns the next handoff. A record does not stop needing protection when it leaves your screen.


## Lesson 5: What Physicians, APPs, Front Office, and Billing Can Do Now

The schedule is full. A payer caller says a claim will stay blocked unless billing supplies a code. At reception, an email asks for a patient roster through a new upload page.

Both are fictional exercises. Neither requires staff to diagnose a cryptographic failure. Each requires a pause, a known contact route, and permission to report a concern.

**Principle:** Verify the request through a route you already trust. Report mistakes immediately.

## Match the action to the job

| Role | Do now | Escalate to the responsible team |
| --- | --- | --- |
| Physicians | Use your own EHR and prescribing accounts. Deny unexpected prompts. Lock your workstation. | Lost access, suspicious approvals, and updates that interrupt care. |
| Advanced practice providers (APPs) | Protect prescribing and messaging access. Arrange approved recovery before changing phones. | A request to use a supervisor's login or bypass a security control. |
| Front office | Use saved portal links. Verify unfamiliar roster or insurance-upload requests through known contacts. | New upload destinations, shared accounts, and unusual requests for patient data. |
| Billing | Protect payer and clearinghouse accounts. Independently verify bank-detail changes using an established contact and the practice's approval process. | Code requests, payment redirection, or unexplained changes in payer access. |
| Practice manager | Name the security contact and backup. Make recovery and downtime procedures available offline. | Gaps requiring IT, vendor, privacy, or leadership decisions. |

HHS's voluntary healthcare cybersecurity goals include individual credentials, MFA, training, incident preparation, and vendor requirements. The exercises here translate those priorities into a proposed office routine. [HHS goals](https://hhscyber.hhs.gov/cybersecurity-performance-goals.html)

## A reporting script that works under pressure

“At [time], I received [request] involving [system]. I [clicked, entered a code, approved, or denied]. Please tell me the next step.”

Use the approved reporting channel. Do not include passwords or codes. Do not forward screenshots containing patient information through personal email or a group chat. The response team can arrange secure evidence collection.

If you already approved a request, say so. Rapid reporting is more useful than a perfect reconstruction. Do not erase messages or investigate the caller yourself.

## Keep care moving safely

Use approved downtime procedures when systems are unavailable. Staff should know where those instructions are and who authorizes the switch. Patient care and restoration need coordinated decisions.

Never install a purported security fix from a caller, email attachment, or pop-up. Report it. Changes to clinical devices belong with IT, clinical engineering, and the manufacturer.

## Practice: the five-minute huddle

Before the huddle, the manager fills in the primary reporting contact, backup contact, and downtime-instruction location on an internal copy of this checklist. Do not put those internal details into the public course.

- [ ] Everyone can find the approved reporting route.
- [ ] Everyone can explain what to do after an accidental approval.
- [ ] Each role has an individual-account or approved access-remediation plan.
- [ ] Recovery does not depend on borrowing another person's account.
- [ ] Billing can explain independent payment-change verification.
- [ ] Staff can find downtime instructions without logging into the unavailable system.

**Check:** A caller correctly names your physician and payer. Does that establish their identity?

**Answer:** No. Familiar details can be obtained elsewhere. End the interaction and verify using a known route.

The reporting route must be easier to find than the workaround.


## Lesson 6: The Practice Plan: Now, Next, and Beyond 90 Days

A vendor renewal reaches the practice manager. It promises advanced encryption. The useful question is whether the promise covers the equipment and connections the practice actually uses.

I would begin with one report journey and a named owner. A vendor's roadmap becomes useful when the practice can connect it to a system, a version, and a test.

**Principle:** A migration plan needs an owner, evidence, a safe test, and a review date.

## Now: make access and reporting work

During the first week, practice leadership names an accountable owner and an IT or managed-service partner. Staff complete the sign-in and reporting exercises. The manager collects unresolved access problems without collecting passwords.

## Next 30 days: follow one workflow

Choose a fictional report route that represents long-lived sensitive information. Include the originating device, archive, EHR, portal, outside recipient, and retained copies or backups. Ask technical staff to identify the cryptography and dependencies; frontline staff identify the real handoffs.

| Record this | Example entry, using fictional systems |
| --- | --- |
| Workflow and information | Prenatal report transferred from imaging to a referring office |
| System and version | Archive A, installed version to be confirmed by IT |
| Accountable owner | Practice manager; technical contact assigned separately |
| Data lifetime | Sensitivity lasts well beyond this encounter |
| Vendor evidence | Written support statement for the installed version |
| Unresolved dependency | External recipient and update signatures not yet assessed |
| Next action and review | Request response, name an owner, set a calendar date |

NIST's migration project emphasizes discovering cryptography use and testing interoperability. This worksheet is our practical translation for a small clinical team. [NCCoE migration project](https://www.nccoe.nist.gov/applied-cryptography/migration-to-pqc)

## Ask vendors three concrete questions

1. What PQC protections are available on our actual product and version, and what requires an upgrade or configuration change?
2. Which connections, stored-data key protections, digital signatures, and device-update checks remain outside that support?
3. What are the delivery dates, end-of-support dates, testing responsibilities, and upgrade or replacement costs?

Request written answers. Record “unknown” when evidence is missing. A browser padlock, TLS 1.3 label, or a generic “quantum-safe” statement alone does not prove full PQC coverage.

## By 90 days: prepare or run a supported pilot

IT and vendors choose an appropriate supported change. Clinical engineering joins for medical devices. Use synthetic data outside production and check that reports arrive, users can recover access, and workflows still function.

Assign rollback authority before the test. If a suitable upgrade is unavailable, the milestone is a documented dependency and replacement or monitoring plan, not a forced deployment. Staff should not change cryptographic settings themselves.

## Beyond 90 days: maintain the plan

Review progress at renewals, support changes, and major advisories. Budget for equipment that cannot be upgraded. Keep testing as methods evolve. “Cryptographic agility” means systems can change their cryptographic protections without an entire rebuild.

These are suggested practice milestones, not government deadlines. NIST's December 3 statement announced a forthcoming faster timeline; recheck it before making a dated procurement commitment. [NIST update](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security)

## Capstone and staff presentation

Complete the worksheet with a workflow, accountable owner, three vendor questions, one test or dependency, and a review date. Then explain it to someone outside IT in one minute.

Use the [Before You Tap Approve HTML presentation](/slides/post-quantum-security-tldr.html) for a short staff huddle. It works offline after downloading, includes a readable all-slides view, and can be printed.

**Check:** The portal vendor has upgraded. Is the project finished?

**Answer:** No. Verify the remaining handoffs, retained copies, signatures, and external dependencies. Close documented gaps with evidence.

The plan is complete enough to use when every unresolved step has someone responsible for it.
