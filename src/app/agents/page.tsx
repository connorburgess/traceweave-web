import type { Metadata } from "next";
import { AgentsDiagram } from "@/components/AgentsDiagram";
import { Button } from "@/components/Button";
import { SourceLink } from "@/components/SourceLink";
import {
  AGENTS_CONNECTION_ROWS,
  AGENTS_REGISTER_REQUEST,
  AGENTS_REGISTER_RESPONSE,
  AGENTS_REQUIRED_NOTICES,
  AGENTS_SETUP_COMMANDS,
  AGENTS_SPEC_REFS,
  AGENTS_VERIFY_RENDERED,
  AGENTS_VERIFY_REQUEST,
} from "@/data/agents-example";

export const metadata: Metadata = {
  title: "For agents",
  description:
    "Connect AI agents to Traceweave locally over A2A to register selected bytes under an owner-configured signing key and verify detached bundles offline.",
  alternates: {
    canonical: "/agents",
  },
};

export default function ForAgentsPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <div className="hero-copy">
            <h1>For agents</h1>
            <p className="lead">
              Let authorized agents ask Traceweave to register selected local bytes under your
              configured signing key, or verify a detached registration bundle against your own
              verifier policy — without handing over private keys, raw file contents, or ambient
              filesystem access.
            </p>
          </div>

          <div
            className="card-muted"
            role="region"
            aria-label="Local integration scope"
            style={{ marginTop: "1.5rem" }}
          >
            <p style={{ marginBottom: "0.45rem" }}>
              <strong>Local development integration only.</strong> The adapter binds to loopback
              HTTP on your own machine (A2A wire 1.0, JSON-RPC). There is no public Traceweave
              signing endpoint, no hosted witness service, and no outbound time-stamping contact.
            </p>
            <p style={{ marginBottom: 0, fontSize: "0.86rem" }}>
              Any hosted witness service remains an open owner decision on the{" "}
              <a href="/roadmap">published roadmap</a>. Until then, nothing is hosted.
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight" aria-labelledby="local-boundary">
        <div className="container">
          <h2 id="local-boundary">Local trust boundary and operations</h2>
          <p className="prose">
            The host machine owns the files, the signing key, the private store, and the verifier
            policy. Requesting agents pass only host-configured opaque references — never filesystem
            paths, URLs, private key bytes, or raw file payloads.
          </p>

          <AgentsDiagram />

          <div className="grid-2" style={{ marginTop: "1.25rem" }}>
            <div className="card">
              <div className="card-title-row">
                <h3 style={{ marginBottom: 0 }}>Register selected bytes</h3>
                <span className="badge badge-active">Explicit consent</span>
              </div>
              <p>
                An authorized caller references selected local artifacts, a configured signing key
                bound to its full public-key digest, a local verifier policy, and a host-side
                consent record tied to the exact file digests.
              </p>
              <ul className="clean-list">
                <li>Aborts without signing if bytes on disk changed after consent.</li>
                <li>
                  Signs locally with a fresh nonce and saves the detached registration bundle in the
                  private local store outside version-controlled checkouts.
                </li>
                <li>
                  Returns opaque store IDs, statement digest, separate verification outcomes, and
                  required notices — never private keys, nonces, or raw bytes.
                </li>
              </ul>
            </div>

            <div className="card">
              <div className="card-title-row">
                <h3 style={{ marginBottom: 0 }}>Verify registration</h3>
                <span className="badge">No signing key</span>
              </div>
              <p>
                A verifier caller needs no signing capability at all. Supplying a signing key
                reference to verify is refused. Verification reads only the stored bundle, optional
                authorized artifact bytes, and the caller-selected local verifier policy.
              </p>
              <ul className="clean-list">
                <li>
                  Reports each dimension separately: signature validity, signer trust under policy,
                  subject and possession match, and time status.
                </li>
                <li>
                  Never collapses results into a single verified boolean; substituted bytes report a
                  valid signature alongside a subject mismatch.
                </li>
                <li>
                  Because outbound time contact is disabled, local-only registrations report{" "}
                  <code>none-valid</code> (No proved time).
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="connect-locally">
        <div className="container">
          <h2 id="connect-locally">Connect locally over A2A</h2>
          <p className="prose">
            The local adapter exposes an A2A Agent Card for capability discovery and a JSON-RPC 2.0
            endpoint on loopback. Discovery metadata describes supported operations only; it is
            separate from artifact signatures and never establishes trust in a signing key.
          </p>

          <div className="table-wrap" style={{ marginTop: "1.25rem" }}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Interface</th>
                  <th scope="col">Local setting</th>
                  <th scope="col">Boundary rule</th>
                </tr>
              </thead>
              <tbody>
                {AGENTS_CONNECTION_ROWS.map((row) => (
                  <tr key={row.field}>
                    <td>
                      <strong>{row.field}</strong>
                    </td>
                    <td className="mono" style={{ fontSize: "0.84rem" }}>
                      {row.value}
                    </td>
                    <td>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 style={{ marginTop: "1.75rem" }}>Run the local adapter</h3>
          <p className="prose">
            Configure your host-local capability file outside any git repository with explicit
            private store path, artifact references, disposable local test key anchor, verifier
            policy, caller tokens, and consent records, then start the loopback listener:
          </p>
          <pre>
            <code>{AGENTS_SETUP_COMMANDS}</code>
          </pre>
        </div>
      </section>

      <section className="section" aria-labelledby="worked-example">
        <div className="container">
          <h2 id="worked-example">Working example: register and verify a build artifact</h2>
          <p className="prose">
            The payloads below come from running the local adapter against a disposable test key and
            synthetic build artifact. Both requests send a single structured JSON data part; text,
            raw byte, and URL parts are refused.
          </p>

          <div className="grid-2" style={{ marginTop: "1.25rem" }}>
            <div className="agents-example-col">
              <h3>1. Register request (authorized registrar)</h3>
              <p style={{ fontSize: "0.88rem" }}>
                Passes opaque references only — no file paths, file bytes, or key material cross the
                request boundary.
              </p>
              <pre>
                <code>{AGENTS_REGISTER_REQUEST}</code>
              </pre>
            </div>

            <div className="agents-example-col">
              <h3>2. Sanitized registration artifact (excerpt)</h3>
              <p style={{ fontSize: "0.88rem" }}>
                Returned inside the completed A2A task artifact. Opaque IDs resolve only inside the
                host&apos;s private local store. Full responses also include{" "}
                <code>resultVersion</code>, <code>transportNotice</code>,{" "}
                <code>renderedLines</code>, <code>requiredNotices</code>, and all separate outcome
                fields.
              </p>
              <pre>
                <code>{AGENTS_REGISTER_RESPONSE}</code>
              </pre>
            </div>
          </div>

          <div className="grid-2" style={{ marginTop: "1rem" }}>
            <div className="agents-example-col">
              <h3>3. Verify request (verify-only caller)</h3>
              <p style={{ fontSize: "0.88rem" }}>
                Uses the same A2A headers with a separate verify-only token — no signing capability
                and no <code>keyRef</code>.
              </p>
              <pre>
                <code>{AGENTS_VERIFY_REQUEST}</code>
              </pre>
            </div>

            <div className="agents-example-col agents-rendered-wrap">
              <h3>4. Rendered verification lines</h3>
              <p style={{ fontSize: "0.88rem" }}>
                Every verification output includes the allow-listed summary lines, explicit time
                status, and all four required notices.
              </p>
              <pre>
                <code>{AGENTS_VERIFY_RENDERED}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="who-signs-and-limits">
        <div className="container">
          <h2 id="who-signs-and-limits">Who signs, and what verification does not establish</h2>
          <p className="prose">
            By default, the signing key belongs to the person or organization running the local
            host, not to an external service. Granting an agent permission to call{" "}
            <code>register</code> authorizes a specific signing operation over exact approved bytes
            — it does not record authorship, creation priority, or legal rights.
          </p>

          <div className="card agents-notices" style={{ marginTop: "1.25rem" }}>
            <h3>Required notices on every agent registration result</h3>
            <ul className="clean-list">
              {AGENTS_REQUIRED_NOTICES.map((sentence) => (
                <li key={sentence}>{sentence}</li>
              ))}
            </ul>
          </div>

          <div className="grid-2" style={{ marginTop: "1.25rem" }}>
            <div className="card">
              <h3>Specification sources</h3>
              <ul className="clean-list">
                <li>
                  <SourceLink
                    path={AGENTS_SPEC_REFS.section19.sourcePath}
                    anchor={AGENTS_SPEC_REFS.section19.anchor}
                    label={AGENTS_SPEC_REFS.section19.label}
                  />
                </li>
                <li>
                  <SourceLink
                    path={AGENTS_SPEC_REFS.localFirst.sourcePath}
                    label={AGENTS_SPEC_REFS.localFirst.label}
                  />
                </li>
                <li>
                  <SourceLink
                    path={AGENTS_SPEC_REFS.trustPolicy.sourcePath}
                    label={AGENTS_SPEC_REFS.trustPolicy.label}
                  />
                </li>
                <li>
                  <SourceLink
                    path={AGENTS_SPEC_REFS.localCardFixture.sourcePath}
                    label={AGENTS_SPEC_REFS.localCardFixture.label}
                  />
                </li>
              </ul>
            </div>

            <div className="card">
              <h3>Current boundaries</h3>
              <ul className="clean-list">
                <li>
                  <strong>Transport:</strong> loopback HTTP is for local development only;
                  production A2A deployments require TLS.
                </li>
                <li>
                  <strong>Key custody:</strong> experimental CLI signing uses disposable local dev
                  keys; production key custody and hosted witness decisions remain open.
                </li>
                <li>
                  <strong>Idempotency:</strong> retrying the same caller and message ID returns the
                  recorded task without re-signing; reusing a consumed single-use consent with a new
                  message ID is rejected.
                </li>
              </ul>
              <div className="actions" style={{ marginTop: "1rem" }}>
                <Button variant="secondary" size="compact" href="/roadmap">
                  Read roadmap status
                </Button>
                <Button variant="link" size="compact" href="/evidence">
                  Evidence &amp; limits
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
