#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditDataSubprocessorDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-data-subprocessor-doctor

Audit data subprocessor disclosures/vendor lists for vendor names, processing purpose, data categories, regions, DPA/legal terms, security controls, change notices, objection process, retention/deletion, transfer mechanisms, machine-readable examples, owners, and contacts.

Usage:\n  api-data-subprocessor-doctor <file.md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditDataSubprocessorDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-data-subprocessor-doctor: ${e.message}`);process.exit(2)}
