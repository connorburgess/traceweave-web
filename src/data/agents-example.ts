/**
 * Tested local A2A adapter contract details and live-captured examples.
 *
 * All commands, endpoints, headers, and JSON payloads below match the local
 * loopback adapter (`skill/tw_a2a.py`) and independent-client interoperability
 * tests run against the official Python A2A SDK (`a2a-sdk==1.3.1`, wire `1.0`,
 * A2A specification `v1.0.1`). Keys, tokens, and digests are disposable local
 * test fixtures — no hosted signing service or public endpoint exists.
 */

export const AGENTS_CONNECTION_ROWS = [
  {
    field: "Agent Card discovery",
    value: "GET http://127.0.0.1:8765/.well-known/agent-card.json",
    note: "Descriptive discovery metadata only — not an artifact signature or publisher trust root.",
  },
  {
    field: "JSON-RPC 2.0 endpoint",
    value: "POST http://127.0.0.1:8765/a2a/v1",
    note: "Loopback development HTTP only (127.0.0.1 or ::1). Non-loopback Host headers and browser Origin headers are refused.",
  },
  {
    field: "Protocol & extension headers",
    value:
      "A2A-Version: 1.0 · A2A-Extensions: https://traceweave.org/a2a/ext/registration/draft-1",
    note: "Wire version 1.0 (A2A v1.0.1); proposed local-only profile extension URI (not published).",
  },
  {
    field: "Caller authentication",
    value: "Authorization: Bearer <host-issued-local-token>",
    note: "Token hashes map to explicit per-caller capabilities, separating register and verify scopes.",
  },
  {
    field: "Outbound network & time",
    value: "Disabled (No proved time)",
    note: "No remote TSA, calendar, or hosted witness contact. Local verification records time outcome none-valid.",
  },
  {
    field: "Tested client interop",
    value: "Official Python a2a-sdk 1.3.1 (local loopback)",
    note: "Verified locally via A2ACardResolver, JsonRpcTransport, SendMessage, GetTask, and error mappings; not a hosted production SLA.",
  },
] as const;

export const AGENTS_SETUP_COMMANDS = `# 1. Build the local Traceweave CLI binary
cargo build -p traceweave

# 2. Inspect the A2A 1.0 Agent Card offline
python3 -I skill/tw_a2a.py print-card \\
  --config /path/to/host-config.json \\
  --host 127.0.0.1 --port 8765

# 3. Start the loopback-only local A2A adapter (development HTTP)
python3 -I skill/tw_a2a.py serve \\
  --config /path/to/host-config.json \\
  --host 127.0.0.1 --port 8765`;

export const AGENTS_REGISTER_REQUEST = `POST /a2a/v1 HTTP/1.1
Host: 127.0.0.1:8765
Content-Type: application/json
Authorization: Bearer <local-registrar-token>
A2A-Version: 1.0
A2A-Extensions: https://traceweave.org/a2a/ext/registration/draft-1

{
  "jsonrpc": "2.0",
  "id": "req-1",
  "method": "SendMessage",
  "params": {
    "message": {
      "messageId": "msg-register-001",
      "role": "ROLE_USER",
      "parts": [
        {
          "mediaType": "application/json",
          "data": {
            "operation": "register",
            "artifactRefs": ["build-artifact-1"],
            "keyRef": "owner-dev-key",
            "policyRef": "local-verifier-policy",
            "consentRef": "consent-build-001"
          }
        }
      ]
    }
  }
}`;

export const AGENTS_REGISTER_RESPONSE = `{
  "operation": "register",
  "bundleId": "bnd_20a603146adb2e632dfe7a9a004d53af",
  "resultId": "res_dd5c0acee063eb6bcc9a289a5edd8e9a",
  "statementSha256": "e446c6a17853b036c922270bcc1c567c2c3173b9fce9edabb7e9b319c048ae59",
  "reference": "tw1-WH3CD8BRAER3DJ924W5WR72PFGA",
  "publicKeySha256": "730a5edc28c2f8daf2d9dce3a01d5f205e35e55582eed2ba26219fabdd4cc9a8",
  "simulated": false,
  "outboundContact": "disabled",
  "outcomes": {
    "envelope": "ok",
    "statement": "ok",
    "signatures": [{ "index": 0, "outcome": "valid" }],
    "signerTrust": [{ "index": 0, "outcome": "trusted" }],
    "subjects": [{ "index": 0, "outcome": "match" }],
    "possession": [{ "index": 0, "outcome": "match" }],
    "time": [{ "signatureIndex": 0, "outcome": "none-valid", "distinctRoots": 0, "quorum": 2 }]
  },
  "notShown": ["authorship", "originality", "first-creation", "ownership", "permission"]
}`;

export const AGENTS_VERIFY_REQUEST = `POST /a2a/v1 HTTP/1.1
Host: 127.0.0.1:8765
Content-Type: application/json
Authorization: Bearer <local-verifier-token>
A2A-Version: 1.0
A2A-Extensions: https://traceweave.org/a2a/ext/registration/draft-1

{
  "jsonrpc": "2.0",
  "id": "req-2",
  "method": "SendMessage",
  "params": {
    "message": {
      "messageId": "msg-verify-001",
      "role": "ROLE_USER",
      "parts": [
        {
          "mediaType": "application/json",
          "data": {
            "operation": "verify",
            "bundleId": "bnd_20a603146adb2e632dfe7a9a004d53af",
            "policyRef": "local-verifier-policy",
            "artifacts": { "0": "build-artifact-1" }
          }
        }
      ]
    }
  }
}`;

export const AGENTS_VERIFY_RENDERED = `Registration of release-artifact.tar.gz (SHA-256 f1d4d226…ffdb).
Content digest: matches the file you supplied.
Signature by key 730a5edc28c2f8daf2d9dce3a01d5f20: valid; signer trusted under your policy.
No proved time for key 730a5edc28c2f8daf2d9dce3a01d5f20.
Reference: tw1-WH3CD8BRAER3DJ924W5WR72PFGA.
It does not show who created the content, that it is original, that the registrant was first to create it, who owns it, or that its use is permitted.
First to register is not first to create.
Comparing the times of two registrations does not show which was made first.
A registration made by or through an agent shows which key signed it and, for a hosted witness, which authenticated caller presented the digest; it does not show whether a person or an agent created the content, or on whose behalf.`;

export const AGENTS_REQUIRED_NOTICES = [
  "It does not show who created the content, that it is original, that the registrant was first to create it, who owns it, or that its use is permitted.",
  "First to register is not first to create.",
  "Comparing the times of two registrations does not show which was made first.",
  "A registration made by or through an agent shows which key signed it and, for a hosted witness, which authenticated caller presented the digest; it does not show whether a person or an agent created the content, or on whose behalf.",
] as const;

export const AGENTS_SPEC_REFS = {
  section19: {
    sourcePath: "spec/registration-record.md",
    anchor: "19-registration-at-creation-time-and-agent-interoperability",
    label: "Registration record — agent interoperability (§19)",
  },
  localFirst: {
    sourcePath: "research/drafts/agent-registration-local-first.md",
    label: "Local-first agent registration design supplement (SK.3)",
  },
  trustPolicy: {
    sourcePath: "spec/trust-policy.md",
    label: "Trust policy specification",
  },
  localCardFixture: {
    sourcePath: "test-vectors/registration/fixtures/a2a-card-local-registrar.json",
    label: "Illustrative local A2A Agent Card fixture",
  },
} as const;
