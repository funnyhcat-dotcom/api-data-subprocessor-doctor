# Data Subprocessor Disclosure

Last updated: 2026-06-29. Version 1.3. Effective date: 2026-07-01. This history/changelog records additions, removals, and material changes.

## Vendor List and Purpose
Subprocessors, vendors, suppliers, third-party providers, and service providers process customer data only for the listed purpose/function. Examples: CloudHost Inc for hosting and storage, MailBridge LLC for email delivery, ObserveCo for monitoring/logs, HelpDesk Ltd for support data, and PayRail for payment processing.

## Data Categories and Regions
Data categories include personal data, customer data, account data, contact email, IP address, metadata, usage data, logs, and support data. Processing location/region/country coverage includes EU, EEA, UK, US, and APAC data centers with hosting location documented per product and plan.

```json
[
  {
    "vendor": "CloudHost Inc",
    "purpose": "hosting and storage",
    "dataCategories": ["customer data", "logs", "metadata"],
    "regions": ["EU", "US"],
    "dpa": "https://example.com/dpa"
  }
]
```

## Legal, Security, Transfer
The DPA / data processing addendum defines controller and processor roles, contractual terms, SCC standard contractual clauses, GDPR obligations, transfer mechanism, adequacy, transfer impact assessment / TIA, cross-border international transfer, and EU-US DPF where applicable. Security controls include SOC 2, ISO 27001, encryption, access control, least privilege, MFA, monitoring, audit logging, and certification review.

## Change Notice and Objection Process
Customers receive advance change notice by email, RSS, and changelog at least 30 days before a new subprocessor or material change. Customers may object by written objection during the review period. Reasonable objection, opt out, termination, and escalation options are documented.

## Retention, Applicability, Contact, Owners
Retention and deletion rules cover erasure, return, backup purge, data lifecycle, and after termination deletion. Applicability is product, module, service, plan, tenant, workspace, enterprise, and region-specific.

Owner: Privacy with Legal, Security, Procurement, and vendor management approval. Review cadence: quarterly and annual vendor review. Contact privacy@example.com, security@example.com, DPO / data protection officer, support ticket, or escalation channel.
