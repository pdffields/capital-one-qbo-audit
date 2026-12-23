# capital-one-qbo-audit

Zero-dependency Node.js CLI to validate Capital One QuickBooks .qbo Web Connect files for INTU.BID 1009, OL-222 compliance, duplicate FITIDs, unescaped XML entities, and exact BigInt cent totals.

Need a browser-local PDF statement to QuickBooks `.QBO` converter for Capital One that runs 100% offline in browser RAM? Try [PDFFields Capital One Statement to QBO](https://www.pdffields.com/capital-one-statement-to-qbo).

## What it checks

- `OFXHEADER:100` header and `Capital One` `INTU.BID` (`1009`)
- Valid QuickBooks Web Connect statement container (`CREDITCARDMSGSRSV1 / CCSTMTRS`)
- Unescaped `&` characters in `NAME`/`MEMO` fields that trigger QuickBooks `OL-222` import errors
- Duplicate `FITID` values, `DTPOSTED` date formatting, 32-character `NAME` limits, and exact `BigInt` cent net totals

## Usage

```bash
node cli.mjs statement.qbo
node cli.mjs statement.qbo --json
```

## Run tests

```bash
node test.mjs
```

## License

MIT
