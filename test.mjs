import assert from "node:assert/strict";
import { auditBankQbo } from "./cli.mjs";

const goodQbo = "OFXHEADER:100\nDATA:OFXSGML\n<OFX>\n<SIGNONMSGSRSV1><SONRS><INTU.BID>1009</INTU.BID></SONRS></SIGNONMSGSRSV1>\n<CREDITCARDMSGSRSV1><CCSTMTTRNRS><CCSTMTRS><CURDEF>USD</CURDEF><BANKTRANLIST>\n<STMTTRN><TRNTYPE>DEBIT</TRNTYPE><DTPOSTED>20261201</DTPOSTED><TRNAMT>-64.00</TRNAMT><FITID>C1</FITID><NAME>OFFICE DEPOT</NAME></STMTTRN>\n<STMTTRN><TRNTYPE>DEBIT</TRNTYPE><DTPOSTED>20261202</DTPOSTED><TRNAMT>-18.25</TRNAMT><FITID>C2</FITID><NAME>POSTAGE</NAME></STMTTRN>\n<STMTTRN><TRNTYPE>CREDIT</TRNTYPE><DTPOSTED>20261203</DTPOSTED><TRNAMT>80.00</TRNAMT><FITID>C3</FITID><NAME>AUTOPAY</NAME></STMTTRN>\n</BANKTRANLIST></CCSTMTRS></CCSTMTTRNRS></CREDITCARDMSGSRSV1>\n</OFX>";
const r1 = auditBankQbo(goodQbo);
assert.equal(r1.ok, true);
assert.equal(r1.intuBid, "1009");

const badAmp = goodQbo.replace("OFFICE DEPOT", "A&B OFFICE").replace("CLIENT WIRE", "A&B CLIENT");
const r2 = auditBankQbo(badAmp);
assert.equal(r2.ok, false);
assert.equal(r2.unescapedAmpersands, 1);

const r3 = auditBankQbo("<OFX></OFX>");
assert.equal(r3.ok, false);

console.log("capital-one-qbo-audit tests: 3/3 passed");
