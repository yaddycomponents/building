import Sparks from './Sparks'
import { useDoom, DOOM_TARGETS } from './context/DoomContext'

// Doctor Doom and his panel. No props: everything comes from the global
// Doom state through useDoom().
function Doom() {
  const { inside, collected, defeated, enter } = useDoom()
  const state = inside ? 'inside' : defeated ? 'outside defeated' : 'outside'

  return (
    <>
      <div className={`doom-figure ${state}`} aria-hidden="true">
        <img src="/doom.webp" alt="" />
        {/* Landing burst: mounts when he comes in, after the flight */}
        {inside && <Sparks key="landing" size={1.6} tone="sparks-doom" />}
      </div>

      <div className={`doom-panel ${inside ? 'inside' : ''}`}>
        {inside ? (
          <p className="doom-status">
            {collected.length === DOOM_TARGETS.length
              ? 'Doom has every hero. Only Iron Man can stop him now.'
              : 'Doom is collecting heroes. Every control is gone.'}
          </p>
        ) : (
          <>
            <button type="button" className="doom-button" onClick={enter}>
              Let Doom in
            </button>
            <p className="doom-status">
              {defeated ? 'Iron Man threw Doom out of the tower' : 'Doom is waiting outside the tower'}
            </p>
          </>
        )}

        {collected.length > 0 && (
          <ol className="doom-list" aria-label="Heroes collected by Doom">
            {collected.map(hero => (
              <li key={hero}>{hero}</li>
            ))}
          </ol>
        )}

        <code className="doom-hint">{'const { collected, defeat } = useDoom()'}</code>
      </div>
    </>
  )
}

export default Doom
