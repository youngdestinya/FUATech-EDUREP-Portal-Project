# FUATech EDUREP — Enterprise Integrated University Portal

**EDUREP** (Enterprise Digital University Resource & Education Portal) is an institutional software platform contracted by the **Federal University of Agriculture and Technology (FUATech), Obio Akpa, Akwa Ibom State, Nigeria** to **Truststack Academy & Educational Services Ltd**.

| Attribute | Details |
| :--- | :--- |
| **Project** | FUATech EDUREP & Integrated Portal |
| **Client** | Federal University of Agriculture and Technology (FUATech), Obio Akpa |
| **Contractor** | Truststack Academy & Educational Services Ltd |
| **Lead Architect** | Destiny Young |
| **Final Production Destinations** | **`https://eportal.fuatech.edu.ng`** & **`https://fuatech.edu.ng/edurep`** |
| **Repository Visibility** | Private — Proprietary Institutional Codebase |

---

## Final Production Deployment Targets

Upon final production cutover, the Integrated Portal and EDUREP modules are architected to be domiciled at:

- **Integrated Portal Hub:** `https://eportal.fuatech.edu.ng`
- **EDUREP Enterprise Workspace:** `https://fuatech.edu.ng/edurep`

---

## Core Portal & EDUREP Features

### 1. Strict 5-Tier Role-Based Access Control (RBAC)
EDUREP enforces scoped institutional access across five governance roles:
- **Student / Applicant:** Personal student dashboard, fee payments, Form 01 course registration, hostel allocation, results/CGPA, and LMS classroom access.
- **Financial Management (Bursary):** Remita TSA, Paystack, and Flutterwave payment reconciliation, Treasury e-Receipt issuance, financial clearance, and revenue ledgers.
- **Academic Registry:** JAMB CAPS & O'Level OCR screening, merit recommendations to the Vice-Chancellor, matriculation number & institutional email minting, HOD score-lock oversight, and official transcript/verification clearance.
- **Vice-Chancellor (Executive Governance):** Final admission approval & provisional offer release, faculty quota & merit/catchment/ELDS analytics, Senate graduation roll ratification, and university-wide broadcast directives.
- **System Architect (Tier-0 Global Administration):** Sovereign cross-pillar oversight, real-time subsystem circuit breakers, live RBAC role inspection, and immutable institutional audit trails.

### 2. End-to-End Undergraduate Admissions Pipeline
- Online UTME, Direct Entry, and International candidate onboarding with OTP verification and JAMB CAPS / O'Level OCR validation.
- Multi-stage statutory approval workflow (`Candidate Submission → Academic Registry Recommendation → Vice-Chancellor Approval → Offer Acceptance → Bursary Financial Clearance → Matriculation`).
- Automated minting of official matriculation numbers (`FUAT2026...`) and `@student.fuatech.edu.ng` institutional email accounts.

### 3. eBursary Collect™ & Multi-Gateway Treasury Settlement
- Support for **Remita TSA (RRR)**, **Paystack**, and **Flutterwave** fee settlement for Screening, Acceptance, Consolidated Tuition, and Hostel fees.
- Live Bursary reconciliation desk with automated official Treasury e-Receipt generation and public RRR verification.

### 4. Student Records, Form 01 Course Registration & Senate Results
- NUC CCMAS-aligned 100L–500L course catalog with unit-ceiling validation (24 CU semester ceiling) and elective add/drop controls.
- Continuous Assessment (CA 30%) + Examination (70%) score entry with HOD score-lock controls and automated 5.00-scale CGPA & honours classification calculation.
- Print-ready A4 PDF generation for Admission Letters, Form 01 Course Registration slips, Treasury Receipts, Statements of Result, and Ceremonial Degree Certificates.

### 5. Hybrid LMS Virtual Classroom & Obio-AI Guardrails
- Interactive courseware classroom automatically unlocked upon Form 01 course registration, featuring structured modules, lecture videos, practical labs, and quizzes.
- **Obio-AI Socratic Assessment Guardrail:** Institutional AI tutor toggleable into Socratic-only mode during examination windows via EDUREP subsystem circuit breakers.

### 6. Cryptographic Credential Verification, Alumni Roll & iTranscript
- **Public Verification Engine (`/verify`):** Instant verification via Matriculation Number, JAMB/Reg Number, Certificate ID (`Cert ID`), Certificate Registry ID (`Cert Registry ID`), Remita RRR, or SHA-256 cryptographic hash with scannable 2D QR codes.
- **Official Alumni Convocation Directory (`/alumni`):** Searchable, paginated graduate registry with direct one-click verification links on every Matric No, Cert ID, and Cert Registry ID.
- **iTranscript & Degree Credential Confirmation (`/transcript`, `/certificate`):** Student-copy digital PDF and official receiving-body/WES/embassy dispatch workflows.

### 7. Institutional Cloud Services & Governance Utilities
- **Microsoft 365 Identity Gateway (`/m365`):** Access and provisioning hub for `@fuatech.edu.ng` and `@student.fuatech.edu.ng` accounts.
- **SERVICOM & Student Complaints Desk (`/complaints`):** Confidential and anonymous grievance ticketing with status tracking.
- **CMS Publishing Studio & Live Header Announcement Bar (`/cms`):** Editorial publishing suite with live header announcement controls and optional post hyperlinking.
- **Real-Time Subsystem Circuit Breakers:** Independent online/maintenance controls for Admissions, Bursary Gateway, Course Registration, LMS Classroom, Obio-AI Socratic Mode, and the QR Certificate Vault.

---

## Architecture & Platform Standards

- **Frontend Architecture:** Modular Single-Page Application (SPA) engineered with modern component-driven web frameworks, strict static typing, and utility-first responsive styling for desktop and mobile campuses.
- **Identity & Security Layer:** Role-Based Access Control (RBAC), cryptographic SHA-256 credential hashing, scannable 2D QR attestation, and NDPA 2023-aligned data governance.
- **Integration Readiness:** Designed for seamless interoperability with JAMB CAPS, Remita TSA / Paystack / Flutterwave payment gateways, Microsoft 365 institutional identity, and enterprise cloud hosting.
- **Print & Compliance Engine:** Standards-compliant A4 PDF rendering for official Senate records, Form 01 slips, Treasury e-Receipts, and degree credentials.

---

*© Truststack Academy & Educational Services Ltd — Engineered for the Federal University of Agriculture and Technology (FUATech), Obio Akpa.*
