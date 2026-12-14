// A cartoon spark burst, like the lab equipment shorting out in Dexter's Laboratory.
//
// It plays once, when it mounts. To fire it again, give it a new key from the
// parent, e.g. <Sparks key={String(powerOn)} />: every time powerOn flips,
// React throws the old burst away and mounts a fresh one.

const BOLTS = [0, 40, 75, 115, 160, 200, 235, 280, 320]
const DOTS = [20, 95, 140, 185, 255, 300, 345]

function Sparks({ size = 1, tone = '' }) {
  return (
    <span className={`sparks ${tone}`} style={{ '--spark-size': size }} aria-hidden="true">
      <span className="spark-flash" />
      {BOLTS.map((angle, i) => (
        <svg
          key={angle}
          className="spark-bolt"
          viewBox="0 0 24 10"
          style={{ '--a': `${angle}deg`, '--d': `${(i % 3) * 30}ms` }}
        >
          <path d="M1 5 L6 1 L10 8 L15 2 L19 7 L23 4" />
        </svg>
      ))}
      {DOTS.map((angle, i) => (
        <span
          key={angle}
          className="spark-dot"
          style={{ '--a': `${angle}deg`, '--d': `${40 + (i % 2) * 40}ms` }}
        />
      ))}
    </span>
  )
}

export default Sparks
