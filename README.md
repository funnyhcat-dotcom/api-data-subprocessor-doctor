# api-data-subprocessor-doctor

A zero-dependency CLI that audits data subprocessor disclosures and vendor lists before privacy reviews, enterprise procurement, or customer security questionnaires stall.

It checks vendor names, processing purpose, data categories, regions, DPA/legal terms, security controls, change notices, objection process, retention/deletion, transfer mechanisms, machine-readable examples, last-updated history, product/plan applicability, owners, and contacts.

## Quick start

```bash
npx api-data-subprocessor-doctor docs/subprocessors.md
```

## Checks

- subprocessor/vendor/provider list
- processing purpose/function
- personal/customer/account/contact/log/metadata/usage/support data categories
- regions, countries, processing locations, hosting locations
- DPA, SCCs, GDPR roles, controller/processor terms
- SOC 2/ISO, encryption, access controls, MFA, monitoring, audits
- advance notice for new subprocessors/material changes
- objection window and reasonable objection process
- retention, deletion, erasure, return, backup purge
- cross-border/international transfer mechanism, TIA, adequacy, DPF
- JSON/YAML/CSV/table example
- last updated, effective date, revision history
- product, plan, module, tenant, workspace applicability
- privacy/legal/security/procurement owners and review cadence
- privacy/security/DPO/support escalation contact

## CI

```bash
api-data-subprocessor-doctor docs/subprocessors.md --min-score 85
```

## License

MIT
