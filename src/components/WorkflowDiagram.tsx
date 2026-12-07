export function WorkflowDiagram() {
  return (
    <figure className="diagram-frame">
      <svg
        viewBox="0 0 880 236"
        role="img"
        aria-labelledby="workflow-svg-title workflow-svg-desc"
        style={{ width: "100%", height: "auto", display: "block" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="workflow-svg-title">
          Three-step Traceweave workflow: Fingerprint, Private catalogue, Report anyone can re-check
        </title>
        <desc id="workflow-svg-desc">
          Step 1 makes fingerprints of your files on your own machine and notes where each part is.
          Step 2 keeps those fingerprints in a private catalogue that holds none of your content.
          Step 3 compares two catalogues and produces a report showing where they match, which
          anyone with the same inputs can re-run to get the same result.
        </desc>

        {/* Step 1 */}
        <g className="wf-step wf-step-1">
          <rect
            x="10"
            y="14"
            width="256"
            height="208"
            rx="2"
            fill="var(--tw-surface)"
            stroke="var(--tw-border)"
            strokeWidth="1"
          />
          <text
            x="30"
            y="44"
            fill="var(--tw-accent)"
            fontFamily="var(--tw-font-mono)"
            fontSize="11.5"
            fontWeight="600"
            letterSpacing="0.06em"
          >
            STEP 01 · FINGERPRINT
          </text>
          <text
            x="30"
            y="72"
            fill="var(--tw-text)"
            fontFamily="var(--tw-font-display)"
            fontSize="19"
            fontWeight="600"
          >
            Fingerprint
          </text>
          <rect x="30" y="92" width="54" height="9" fill="var(--tw-border)" />
          <rect x="90" y="92" width="72" height="9" fill="var(--tw-accent)" />
          <rect x="168" y="92" width="52" height="9" fill="var(--tw-border)" />
          <rect x="30" y="109" width="90" height="9" fill="var(--tw-accent)" opacity="0.55" />
          <rect x="126" y="109" width="66" height="9" fill="var(--tw-border)" />
          <text
            x="30"
            y="148"
            fill="var(--tw-text-muted)"
            fontFamily="var(--tw-font-text)"
            fontSize="13.5"
          >
            Makes fingerprints of
          </text>
          <text
            x="30"
            y="167"
            fill="var(--tw-text-muted)"
            fontFamily="var(--tw-font-text)"
            fontSize="13.5"
          >
            your files on your machine
          </text>
          <text
            x="30"
            y="186"
            fill="var(--tw-text-muted)"
            fontFamily="var(--tw-font-text)"
            fontSize="13.5"
          >
            and notes where each sits.
          </text>
        </g>

        {/* Arrow 1 -> 2 */}
        <g className="wf-arrow wf-arrow-1" stroke="var(--tw-accent)" strokeWidth="1.6" fill="none">
          <line x1="274" y1="118" x2="304" y2="118" />
          <polyline points="296,111 304,118 296,125" strokeLinecap="square" strokeLinejoin="miter" />
        </g>

        {/* Step 2 */}
        <g className="wf-step wf-step-2">
          <rect
            x="312"
            y="14"
            width="256"
            height="208"
            rx="2"
            fill="var(--tw-surface)"
            stroke="var(--tw-border)"
            strokeWidth="1"
          />
          <text
            x="332"
            y="44"
            fill="var(--tw-accent)"
            fontFamily="var(--tw-font-mono)"
            fontSize="11.5"
            fontWeight="600"
            letterSpacing="0.06em"
          >
            STEP 02 · KEEP PRIVATE
          </text>
          <text
            x="332"
            y="72"
            fill="var(--tw-text)"
            fontFamily="var(--tw-font-display)"
            fontSize="19"
            fontWeight="600"
          >
            Private catalogue
          </text>
          <rect
            x="332"
            y="90"
            width="216"
            height="34"
            rx="0"
            fill="var(--tw-surface-raised)"
            stroke="var(--tw-border)"
            strokeWidth="1"
          />
          <text
            x="342"
            y="104"
            fill="var(--tw-text-muted)"
            fontFamily="var(--tw-font-mono)"
            fontSize="10"
          >
            13c53975ffd60dcc · [16, 29]
          </text>
          <text
            x="342"
            y="118"
            fill="var(--tw-accent)"
            fontFamily="var(--tw-font-mono)"
            fontSize="10"
          >
            no raw content stored
          </text>
          <text
            x="332"
            y="148"
            fill="var(--tw-text-muted)"
            fontFamily="var(--tw-font-text)"
            fontSize="13.5"
          >
            Stays on your own machine.
          </text>
          <text
            x="332"
            y="167"
            fill="var(--tw-text-muted)"
            fontFamily="var(--tw-font-text)"
            fontSize="13.5"
          >
            Holds fingerprints only,
          </text>
          <text
            x="332"
            y="186"
            fill="var(--tw-text-muted)"
            fontFamily="var(--tw-font-text)"
            fontSize="13.5"
          >
            never your actual text.
          </text>
        </g>

        {/* Arrow 2 -> 3 */}
        <g className="wf-arrow wf-arrow-2" stroke="var(--tw-accent)" strokeWidth="1.6" fill="none">
          <line x1="576" y1="118" x2="606" y2="118" />
          <polyline points="598,111 606,118 598,125" strokeLinecap="square" strokeLinejoin="miter" />
        </g>

        {/* Step 3 */}
        <g className="wf-step wf-step-3">
          <rect
            x="614"
            y="14"
            width="256"
            height="208"
            rx="2"
            fill="var(--tw-surface)"
            stroke="var(--tw-accent)"
            strokeWidth="1.5"
          />
          <text
            x="634"
            y="44"
            fill="var(--tw-accent)"
            fontFamily="var(--tw-font-mono)"
            fontSize="11.5"
            fontWeight="600"
            letterSpacing="0.06em"
          >
            STEP 03 · COMPARE
          </text>
          <text
            x="634"
            y="72"
            fill="var(--tw-text)"
            fontFamily="var(--tw-font-display)"
            fontSize="19"
            fontWeight="600"
          >
            Checkable report
          </text>
          <rect
            x="634"
            y="90"
            width="216"
            height="34"
            rx="0"
            fill="var(--tw-surface-raised)"
            stroke="var(--tw-border)"
            strokeWidth="1"
          />
          <text
            x="644"
            y="104"
            fill="var(--tw-text)"
            fontFamily="var(--tw-font-mono)"
            fontSize="10"
          >
            found: 14/14 · overall: 14/39
          </text>
          <text
            x="644"
            y="118"
            fill="var(--tw-text-muted)"
            fontFamily="var(--tw-font-mono)"
            fontSize="10"
          >
            report digest: 081d8600…
          </text>
          <text
            x="634"
            y="148"
            fill="var(--tw-text-muted)"
            fontFamily="var(--tw-font-text)"
            fontSize="13.5"
          >
            Shows where the files match.
          </text>
          <text
            x="634"
            y="167"
            fill="var(--tw-text-muted)"
            fontFamily="var(--tw-font-text)"
            fontSize="13.5"
          >
            Anyone with the same inputs
          </text>
          <text
            x="634"
            y="186"
            fill="var(--tw-text-muted)"
            fontFamily="var(--tw-font-text)"
            fontSize="13.5"
          >
            gets the same result.
          </text>
        </g>
      </svg>
      <figcaption className="diagram-caption">
        The comparison reads only fingerprints, never your text, so anyone with the same inputs gets
        exactly the same report.
      </figcaption>
    </figure>
  );
}
