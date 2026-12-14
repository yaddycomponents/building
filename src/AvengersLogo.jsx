import Sparks from './Sparks'
// Public-domain "A" from SVG Repo (Modern UI Icons by Templarian).
import avengersSvg from './assets/marvel-avengers.svg?raw'

// Pull the single path out of the file, so we can draw it as neon tubing.
const A_PATH = avengersSvg.match(/ d="([^"]+)"/)[1]

// The Avengers "A" as a neon sign on the tower roof. The logo's outline is
// drawn twice: a wide coloured glow and a thin white-hot core, like real neon.
function AvengersLogo({ lit }) {
  return (
    <div className={`avengers-logo ${lit ? 'lit' : ''}`}>
      {/* New key on every power change replays the spark burst */}
      <Sparks key={String(lit)} size={1.6} />
      <svg viewBox="16 16 44 44" role="img" aria-label="Avengers logo">
        <path className="tube-glow" d={A_PATH} />
        <path className="tube-core" d={A_PATH} />
      </svg>
    </div>
  )
}

export default AvengersLogo
