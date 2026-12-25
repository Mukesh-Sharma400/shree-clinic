const HEART =
  "M55.4 86.5C30 78 6 64 6 44C6 30 17 20.5 29 20.5C36 20.5 42 23 46.5 26.3C50 16 58 9 70 9C83 9 92.5 19 92.5 32C92.5 43 86 53 78 62.5C84 51 86.5 43 86.5 36C86.5 24 79 15.7 68 15.7C59 15.7 51 20 46.5 29.3C42 26.5 38 25.3 33 25.3C21 25.3 14 33 14 44C14 60 32 75 55.4 86.5Z";
const BEAT = "M31.8 57H45L47 53.8L49.3 61L53 40L56 69L59 49L61 55.6L62.5 54.2H75.6";

/** The clinic's symbol. `soft` is the large, pale one used in the background. */
export default function Symbol({ soft = false }: { soft?: boolean }) {
  return (
    <svg viewBox="3.7 2.2 91 91" aria-hidden="true">
      <path d={HEART} fill={soft ? "var(--soft)" : "var(--red)"} />
      <g fill={soft ? "var(--soft)" : "var(--ink)"}>
        <rect x="45.8" y="33.3" width="16" height="42.9" rx="2" />
        <rect x="31.8" y="46.7" width="43.8" height="16.1" rx="2" />
      </g>
      {!soft && <path d={BEAT} fill="none" stroke="var(--white)" strokeWidth="2.1" strokeLinejoin="round" />}
    </svg>
  );
}
