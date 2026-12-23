import Snowfall from './Snowfall'

const RAINDROPS = [
  { pos: 'left-[2%]', h: 'h-10', anim: 'animate-[rain-fall_0.85s_linear_0s_infinite]' },
  { pos: 'left-[6%]', h: 'h-14', anim: 'animate-[rain-fall_0.75s_linear_-0.3s_infinite]' },
  { pos: 'left-[10%]', h: 'h-8', anim: 'animate-[rain-fall_0.95s_linear_-0.6s_infinite]' },
  { pos: 'left-[14%]', h: 'h-16', anim: 'animate-[rain-fall_0.7s_linear_-0.15s_infinite]' },
  { pos: 'left-[18%]', h: 'h-12', anim: 'animate-[rain-fall_0.9s_linear_-0.45s_infinite]' },
  { pos: 'left-[22%]', h: 'h-9', anim: 'animate-[rain-fall_0.8s_linear_-0.75s_infinite]' },
  { pos: 'left-[26%]', h: 'h-14', anim: 'animate-[rain-fall_0.72s_linear_-0.2s_infinite]' },
  { pos: 'left-[30%]', h: 'h-11', anim: 'animate-[rain-fall_0.88s_linear_-0.5s_infinite]' },
  { pos: 'left-[34%]', h: 'h-16', anim: 'animate-[rain-fall_0.68s_linear_-0.1s_infinite]' },
  { pos: 'left-[38%]', h: 'h-10', anim: 'animate-[rain-fall_0.92s_linear_-0.7s_infinite]' },
  { pos: 'left-[42%]', h: 'h-14', anim: 'animate-[rain-fall_0.78s_linear_-0.35s_infinite]' },
  { pos: 'left-[46%]', h: 'h-9', anim: 'animate-[rain-fall_0.86s_linear_-0.55s_infinite]' },
  { pos: 'left-[50%]', h: 'h-16', anim: 'animate-[rain-fall_0.74s_linear_-0.25s_infinite]' },
  { pos: 'left-[54%]', h: 'h-12', anim: 'animate-[rain-fall_0.84s_linear_-0.65s_infinite]' },
  { pos: 'left-[58%]', h: 'h-10', anim: 'animate-[rain-fall_0.96s_linear_-0.4s_infinite]' },
  { pos: 'left-[62%]', h: 'h-14', anim: 'animate-[rain-fall_0.7s_linear_-0.8s_infinite]' },
  { pos: 'left-[66%]', h: 'h-11', anim: 'animate-[rain-fall_0.9s_linear_-0.12s_infinite]' },
  { pos: 'left-[70%]', h: 'h-16', anim: 'animate-[rain-fall_0.76s_linear_-0.48s_infinite]' },
  { pos: 'left-[74%]', h: 'h-9', anim: 'animate-[rain-fall_0.82s_linear_-0.28s_infinite]' },
  { pos: 'left-[78%]', h: 'h-14', anim: 'animate-[rain-fall_0.72s_linear_-0.62s_infinite]' },
  { pos: 'left-[82%]', h: 'h-12', anim: 'animate-[rain-fall_0.88s_linear_-0.18s_infinite]' },
  { pos: 'left-[86%]', h: 'h-10', anim: 'animate-[rain-fall_0.94s_linear_-0.52s_infinite]' },
  { pos: 'left-[90%]', h: 'h-16', anim: 'animate-[rain-fall_0.7s_linear_-0.32s_infinite]' },
  { pos: 'left-[94%]', h: 'h-11', anim: 'animate-[rain-fall_0.86s_linear_-0.72s_infinite]' },
  { pos: 'left-[98%]', h: 'h-14', anim: 'animate-[rain-fall_0.78s_linear_-0.08s_infinite]' },
  { pos: 'left-[8%]', h: 'h-12', anim: 'animate-[rain-fall_0.66s_linear_-0.38s_infinite]' },
  { pos: 'left-[24%]', h: 'h-10', anim: 'animate-[rain-fall_0.82s_linear_-0.58s_infinite]' },
  { pos: 'left-[44%]', h: 'h-14', anim: 'animate-[rain-fall_0.68s_linear_-0.14s_infinite]' },
  { pos: 'left-[64%]', h: 'h-10', anim: 'animate-[rain-fall_0.8s_linear_-0.42s_infinite]' },
  { pos: 'left-[84%]', h: 'h-14', anim: 'animate-[rain-fall_0.74s_linear_-0.68s_infinite]' },
]

const SUN_MOTES = [
  { pos: 'left-[12%] top-[22%]', size: 'h-2.5 w-2.5', anim: 'animate-[sun-mote_4.5s_ease-in-out_0s_infinite]' },
  { pos: 'left-[26%] top-[48%]', size: 'h-2 w-2', anim: 'animate-[sun-mote_5.2s_ease-in-out_-1s_infinite]' },
  { pos: 'left-[40%] top-[28%]', size: 'h-3 w-3', anim: 'animate-[sun-mote_6s_ease-in-out_-2s_infinite]' },
  { pos: 'left-[58%] top-[62%]', size: 'h-2 w-2', anim: 'animate-[sun-mote_4.8s_ease-in-out_-0.5s_infinite]' },
  { pos: 'left-[72%] top-[36%]', size: 'h-3.5 w-3.5', anim: 'animate-[sun-mote_5.8s_ease-in-out_-1.5s_infinite]' },
  { pos: 'left-[84%] top-[56%]', size: 'h-2.5 w-2.5', anim: 'animate-[sun-mote_4.2s_ease-in-out_-2.2s_infinite]' },
  { pos: 'left-[18%] top-[74%]', size: 'h-3 w-3', anim: 'animate-[sun-mote_6.4s_ease-in-out_-3s_infinite]' },
  { pos: 'left-[65%] top-[18%]', size: 'h-2 w-2', anim: 'animate-[sun-mote_5s_ease-in-out_-1.2s_infinite]' },
  { pos: 'left-[35%] top-[78%]', size: 'h-2.5 w-2.5', anim: 'animate-[sun-mote_5.5s_ease-in-out_-2.6s_infinite]' },
  { pos: 'left-[90%] top-[28%]', size: 'h-2 w-2', anim: 'animate-[sun-mote_4.6s_ease-in-out_-0.8s_infinite]' },
]

// Clean stylized tornado swirling loops (lightweight, friendly, balanced)
const TORNADO_LOOPS = [
  { top: 'top-[14%]', size: 'h-10 w-[340px] sm:w-[420px]', anim: 'animate-[tornado-band-drift_2.8s_ease-in-out_infinite]' },
  { top: 'top-[24%]', size: 'h-9 w-[280px] sm:w-[340px]', anim: 'animate-[tornado-band-drift_2.4s_ease-in-out_-0.4s_infinite]' },
  { top: 'top-[34%]', size: 'h-8 w-[225px] sm:w-[270px]', anim: 'animate-[tornado-band-drift_2.1s_ease-in-out_-0.9s_infinite]' },
  { top: 'top-[44%]', size: 'h-7 w-[178px] sm:w-[215px]', anim: 'animate-[tornado-band-drift_1.9s_ease-in-out_-0.3s_infinite]' },
  { top: 'top-[54%]', size: 'h-6 w-[138px] sm:w-[165px]', anim: 'animate-[tornado-band-drift_1.7s_ease-in-out_-0.7s_infinite]' },
  { top: 'top-[63%]', size: 'h-5 w-[104px] sm:w-[125px]', anim: 'animate-[tornado-band-drift_1.5s_ease-in-out_-1.1s_infinite]' },
  { top: 'top-[72%]', size: 'h-4 w-[76px] sm:w-[92px]', anim: 'animate-[tornado-band-drift_1.35s_ease-in-out_-0.5s_infinite]' },
  { top: 'top-[80%]', size: 'h-3.5 w-[52px] sm:w-[66px]', anim: 'animate-[tornado-band-drift_1.2s_ease-in-out_-0.2s_infinite]' },
]

// Leaves swirling playfully in the tornado breeze
const SWIRLING_LEAVES = [
  { pos: 'left-[48%] top-[78%]', size: 'h-7 w-7', color: '#16a34a', anim: 'animate-[leaf-tornado_3.2s_linear_0s_infinite]' },
  { pos: 'left-[54%] top-[68%]', size: 'h-6 w-6', color: '#ca8a04', anim: 'animate-[leaf-tornado_2.8s_linear_-0.8s_infinite]' },
  { pos: 'left-[44%] top-[82%]', size: 'h-8 w-8', color: '#15803d', anim: 'animate-[leaf-tornado_3.6s_linear_-1.6s_infinite]' },
  { pos: 'left-[52%] top-[60%]', size: 'h-6 w-6', color: '#d97706', anim: 'animate-[leaf-tornado_2.5s_linear_-0.4s_infinite]' },
  { pos: 'left-[46%] top-[72%]', size: 'h-7 w-7', color: '#22c55e', anim: 'animate-[leaf-tornado_3.1s_linear_-2.1s_infinite]' },
  { pos: 'left-[56%] top-[84%]', size: 'h-6 w-6', color: '#b45309', anim: 'animate-[leaf-tornado_2.9s_linear_-1.3s_infinite]' },
  { pos: 'left-[42%] top-[58%]', size: 'h-7 w-7', color: '#65a30d', anim: 'animate-[leaf-tornado_3.4s_linear_-0.6s_infinite]' },
  { pos: 'left-[50%] top-[76%]', size: 'h-5 w-5', color: '#ea580c', anim: 'animate-[leaf-tornado_2.4s_linear_-1.9s_infinite]' },
  { pos: 'left-[58%] top-[66%]', size: 'h-7 w-7', color: '#166534', anim: 'animate-[leaf-tornado_3.5s_linear_-2.5s_infinite]' },
  { pos: 'left-[45%] top-[50%]', size: 'h-6 w-6', color: '#4d7c0f', anim: 'animate-[leaf-tornado_2.7s_linear_-1.1s_infinite]' },
  { pos: 'left-[32%] top-[74%]', size: 'h-6 w-6', color: '#22c55e', anim: 'animate-[leaf-tornado_3.8s_linear_-0.9s_infinite]' },
  { pos: 'left-[68%] top-[70%]', size: 'h-6 w-6', color: '#ca8a04', anim: 'animate-[leaf-tornado_3.3s_linear_-1.7s_infinite]' },
]

const LeafIcon = ({ className, color }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path
      d="M19.5 4.5C12.5 4.5 6 9 4.5 19.5C15 18 19.5 11.5 19.5 4.5Z"
      fill={color}
      fillOpacity="0.92"
    />
    <path
      d="M5 19C8.5 14 13 9.5 18.5 5.5"
      stroke="#fefce8"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeOpacity="0.7"
    />
  </svg>
)

const WeatherEffects = ({ mode = 'snow', enabled = true }) => {
  if (!enabled) return null

  if (mode === 'snow') {
    return <Snowfall enabled />
  }

  if (mode === 'rain') {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden motion-reduce:hidden"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-700/20 via-sky-700/10 to-slate-900/20 dark:from-slate-950/45 dark:via-sky-950/20 dark:to-indigo-950/35" />

        {/* Sky Lightning Flash */}
        <div className="absolute inset-0 animate-[lightning-flash_6.5s_ease-out_infinite] bg-gradient-to-b from-sky-100/75 via-blue-100/35 to-transparent dark:from-sky-200/45 dark:via-indigo-200/20" />

        {/* Jagged Lightning Bolt #1 */}
        <svg
          viewBox="0 0 120 340"
          className="fixed left-[16%] top-0 h-[58vh] w-28 animate-[lightning-bolt_6.5s_ease-out_infinite] drop-shadow-[0_0_24px_rgba(125,211,252,0.95)]"
        >
          <path
            d="M66 0 L42 110 L70 118 L34 225 L58 232 L22 340 L84 205 L56 196 L94 94 L66 86 Z"
            fill="#e0f2fe"
          />
          <path d="M54 112 L18 168 L42 146 Z" fill="#bae6fd" />
        </svg>

        {/* Jagged Lightning Bolt #2 */}
        <svg
          viewBox="0 0 110 300"
          className="fixed right-[18%] top-0 h-[50vh] w-24 animate-[lightning-bolt_8.5s_ease-out_-3.4s_infinite] drop-shadow-[0_0_22px_rgba(186,230,253,0.95)]"
        >
          <path
            d="M52 0 L34 96 L62 104 L28 198 L50 205 L18 300 L76 178 L50 170 L84 78 L56 70 Z"
            fill="#f0f9ff"
          />
        </svg>

        {RAINDROPS.map((drop, idx) => (
          <span
            key={idx}
            className={`fixed -top-[15vh] w-[2px] rounded-full bg-gradient-to-b from-transparent via-sky-500/70 to-blue-600/85 shadow-[0_0_6px_rgba(56,189,248,0.4)] will-change-transform dark:via-sky-300/65 dark:to-cyan-200/90 ${drop.pos} ${drop.h} ${drop.anim}`}
          />
        ))}
      </div>
    )
  }

  if (mode === 'sun') {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden motion-reduce:hidden"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_88%_12%,rgba(251,191,36,0.34),transparent_52%)] dark:bg-[radial-gradient(circle_at_88%_12%,rgba(251,191,36,0.24),transparent_52%)]" />

        <div className="fixed -right-14 -top-10 h-64 w-64 sm:h-80 sm:w-80">
          <div className="absolute inset-0 animate-[sun-spin_28s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,rgba(251,191,36,0.3)_0deg_15deg,transparent_15deg_45deg,rgba(253,224,71,0.3)_45deg_60deg,transparent_60deg_90deg,rgba(251,191,36,0.3)_90deg_105deg,transparent_105deg_135deg,rgba(253,224,71,0.3)_135deg_150deg,transparent_150deg_180deg,rgba(251,191,36,0.3)_180deg_195deg,transparent_195deg_225deg,rgba(253,224,71,0.3)_225deg_240deg,transparent_240deg_270deg,rgba(251,191,36,0.3)_270deg_285deg,transparent_285deg_315deg,rgba(253,224,71,0.3)_315deg_330deg,transparent_330deg_360deg)] blur-md" />
          <div className="absolute inset-12 animate-[sun-pulse_4s_ease-in-out_infinite] rounded-full bg-gradient-to-br from-yellow-200 via-amber-300 to-orange-400 opacity-90 shadow-[0_0_90px_rgba(251,191,36,0.7)] blur-[2px] dark:opacity-80" />
        </div>

        {SUN_MOTES.map((mote, idx) => (
          <span
            key={idx}
            className={`fixed rounded-full bg-amber-300/85 shadow-[0_0_12px_rgba(251,191,36,0.75)] blur-[0.5px] will-change-transform dark:bg-yellow-200/75 ${mote.pos} ${mote.size} ${mote.anim}`}
          />
        ))}
      </div>
    )
  }

  if (mode === 'tornado') {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden motion-reduce:hidden"
        aria-hidden="true"
      >
        {/* Soft breezy sky wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-300/25 via-emerald-100/15 to-teal-100/20 dark:from-slate-900/45 dark:via-slate-800/25 dark:to-teal-950/30" />

        {/* Clean stylized normal tornado funnel */}
        <div className="fixed left-1/2 top-0 h-screen w-[520px] origin-top animate-[tornado-core-sway_5.8s_ease-in-out_infinite]">
          {/* Soft top cloud puff */}
          <div className="absolute left-1/2 top-[2%] h-24 w-[440px] -translate-x-1/2 rounded-full bg-gradient-to-b from-slate-400/40 via-slate-300/25 to-transparent blur-xl dark:from-slate-500/40 dark:via-slate-600/20" />

          {/* Clean tapering swirling loops */}
          {TORNADO_LOOPS.map((loop, idx) => (
            <div
              key={idx}
              className={`absolute left-1/2 rounded-full border-2 border-slate-500/35 bg-gradient-to-r from-slate-400/10 via-white/35 to-slate-400/10 backdrop-blur-[1px] will-change-transform dark:border-sky-200/25 dark:from-slate-500/10 dark:via-sky-100/20 dark:to-slate-500/10 ${loop.top} ${loop.size} ${loop.anim}`}
            />
          ))}

          {/* Gentle curved wind ribbon lines */}
          <svg
            viewBox="0 0 320 420"
            className="absolute left-1/2 top-[12%] h-[74vh] w-[360px] -translate-x-1/2 opacity-55"
            fill="none"
          >
            <path
              d="M25 20 C120 40 240 28 295 55 C240 88 80 78 58 118 C110 152 245 140 262 178 C205 212 95 202 88 242 C135 272 225 266 226 302 C180 328 118 328 122 362 C152 384 192 386 168 412"
              stroke="currentColor"
              className="text-slate-500/60 dark:text-sky-200/50"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Swirling leaves flying in the wind */}
        {SWIRLING_LEAVES.map((leaf, idx) => (
          <div
            key={idx}
            className={`fixed drop-shadow-[0_2px_6px_rgba(0,0,0,0.2)] will-change-transform ${leaf.pos} ${leaf.anim}`}
          >
            <LeafIcon className={leaf.size} color={leaf.color} />
          </div>
        ))}
      </div>
    )
  }

  return null
}

export default WeatherEffects
