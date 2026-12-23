import { useWeather } from '../../context/WeatherContext'

// Fluffy cute bird perched on top edge of a card in Sun mode
const PerchedBird = ({ color = '#f59e0b', belly = '#fef3c7', flip = false, delayClass = '' }) => (
  <svg
    viewBox="0 0 36 28"
    className={`h-6 w-8 origin-bottom drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)] animate-[bird-bob_2.8s_ease-in-out_infinite] ${delayClass} ${
      flip ? '-scale-x-100' : ''
    }`}
    aria-hidden="true"
  >
    <path d="M15 22 L15 26 M19 22 L19 26 M13 26 L17 26 M18 26 L22 26" stroke="#78350f" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M9 16 L2 12 L4 18 Z" fill={color} />
    <ellipse cx="17" cy="16" rx="9" ry="7" fill={color} />
    <ellipse cx="18" cy="18" rx="6" ry="4" fill={belly} />
    <path d="M11 14 Q16 10 21 15 Q16 18 11 16 Z" fill={color} stroke="#92400e" strokeOpacity="0.25" strokeWidth="0.8" />
    <circle cx="24" cy="11" r="5.5" fill={color} />
    <circle cx="26" cy="10" r="1.2" fill="#1e293b" />
    <circle cx="26.4" cy="9.6" r="0.4" fill="#ffffff" />
    <path d="M29 10.5 L34 12 L29 13.5 Z" fill="#ea580c" />
  </svg>
)

// Little green tree / branch accent growing beside the hero or card in Sun mode
const MiniTree = ({ side = 'left' }) => (
  <svg
    viewBox="0 0 64 72"
    className={`pointer-events-none h-16 w-14 origin-bottom animate-[branch-sway_4.6s_ease-in-out_infinite] drop-shadow-[0_4px_8px_rgba(22,101,52,0.2)] ${
      side === 'right' ? '-scale-x-100' : ''
    }`}
    aria-hidden="true"
  >
    <path d="M30 70 Q31 52 28 38 L34 38 Q35 52 38 70 Z" fill="#78350f" />
    <path d="M31 52 Q24 46 18 42" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <circle cx="32" cy="24" r="16" fill="#22c55e" />
    <circle cx="20" cy="32" r="12" fill="#16a34a" />
    <circle cx="44" cy="32" r="11" fill="#15803d" />
    <circle cx="32" cy="16" r="10" fill="#4ade80" fillOpacity="0.85" />
    <circle cx="24" cy="22" r="5" fill="#86efac" fillOpacity="0.7" />
  </svg>
)

// Delicate swirling wind gust SVG skimming across cards in Wind/Tornado mode
const CardWindGust = ({ delayClass = '', className = '' }) => (
  <svg
    viewBox="0 0 220 28"
    fill="none"
    className={`pointer-events-none h-5 w-40 text-teal-600/55 animate-[card-wind-streak_3.4s_ease-in-out_infinite] dark:text-teal-200/55 ${delayClass} ${className}`}
    aria-hidden="true"
  >
    <path
      d="M2 18 C48 18 82 6 132 12 C164 16 190 22 206 14 C214 10 214 4 206 3 C200 2 197 8 202 11"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M28 24 C74 24 108 16 154 20"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeOpacity="0.55"
    />
  </svg>
)

const CardWeatherDecor = ({ variant = 'card', index = 0 }) => {
  const { weatherMode, weatherEnabled } = useWeather()
  if (!weatherEnabled) return null

  // ❄ SNOW: Fluffy accumulated snow drift sitting on top edge & left corner with tiny icicles
  if (weatherMode === 'snow') {
    const isHero = variant === 'hero'
    return (
      <div className="pointer-events-none absolute inset-x-0 -top-2 z-20" aria-hidden="true">
        <svg
          viewBox={isHero ? '0 0 600 34' : '0 0 300 32'}
          preserveAspectRatio="none"
          className={`w-full drop-shadow-[0_4px_6px_rgba(148,163,184,0.35)] ${
            isHero ? 'h-8' : 'h-7'
          }`}
        >
          {isHero ? (
            <>
              <path
                d="M0,22 C0,8 14,3 34,5 C52,7 64,1 92,3 C118,5 130,10 162,7 C192,4 214,1 252,5 C286,9 322,3 360,6 C398,9 428,2 468,5 C504,8 526,3 558,6 C582,8 600,10 600,22 L592,20 C570,18 548,22 522,19 C492,16 462,21 430,18 C394,14 358,20 320,17 C282,14 244,21 206,18 C168,15 132,21 96,19 C64,17 44,26 24,25 C10,25 2,26 0,22 Z"
                fill="url(#heroSnowGrad)"
              />
              <path d="M18,22 L21,33 L24,22 Z M32,21 L34,30 L37,21 Z M545,19 L548,28 L551,19 Z" fill="#e0f2fe" fillOpacity="0.92" />
              <defs>
                <linearGradient id="heroSnowGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="72%" stopColor="#f0f9ff" />
                  <stop offset="100%" stopColor="#bae6fd" />
                </linearGradient>
              </defs>
            </>
          ) : (
            <>
              <path
                d="M0,22 C0,8 12,2 30,4 C48,6 58,0 82,3 C106,6 118,11 146,8 C172,5 194,2 222,7 C248,11 274,6 300,16 L296,19 C268,17 242,20 214,17 C184,14 156,19 128,17 C96,15 72,21 48,22 C28,23 14,29 6,25 C1,23 0,23 0,22 Z"
                fill={`url(#cardSnow-${index})`}
              />
              <path d="M12,23 L15,32 L18,22 Z M28,21 L30,29 L33,21 Z M46,20 L48,26 L50,20 Z" fill="#e0f2fe" fillOpacity="0.9" />
              <defs>
                <linearGradient id={`cardSnow-${index}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="70%" stopColor="#f0f9ff" />
                  <stop offset="100%" stopColor="#bae6fd" />
                </linearGradient>
              </defs>
            </>
          )}
        </svg>
      </div>
    )
  }

  // ☀ SUN: Cute perched birds sitting on top edge + swaying mini trees
  if (weatherMode === 'sun') {
    if (variant === 'hero') {
      return (
        <>
          <div className="pointer-events-none absolute -top-5 left-10 z-20 flex items-end gap-2 sm:left-16" aria-hidden="true">
            <PerchedBird color="#f59e0b" belly="#fef3c7" />
            <PerchedBird color="#0ea5e9" belly="#e0f2fe" flip delayClass="[animation-delay:-0.8s]" />
          </div>
          <div className="pointer-events-none absolute -top-5 right-10 z-20 flex items-end gap-1.5 sm:right-16" aria-hidden="true">
            <PerchedBird color="#ec4899" belly="#fce7f3" delayClass="[animation-delay:-1.4s]" />
          </div>
          <div className="pointer-events-none absolute -bottom-1 -left-2 z-20 hidden sm:block" aria-hidden="true">
            <MiniTree side="left" />
          </div>
          <div className="pointer-events-none absolute -bottom-1 -right-2 z-20 hidden sm:block" aria-hidden="true">
            <MiniTree side="right" />
          </div>
        </>
      )
    }

    const showBirdOnCard = index === 0 || index === 2 || index === 4 || index === 7 || index === 9
    const showTreeOnCard = index === 1 || index === 5 || index === 6 || index === 8
    const palettes = [
      { color: '#f59e0b', belly: '#fef3c7', flip: false },
      { color: '#0ea5e9', belly: '#e0f2fe', flip: true },
      { color: '#f43f5e', belly: '#ffe4e6', flip: false },
      { color: '#10b981', belly: '#d1fae5', flip: true },
    ]
    const palette = palettes[index % palettes.length]

    return (
      <>
        {showBirdOnCard && (
          <div
            className="pointer-events-none absolute -top-5 right-7 z-20 flex items-end gap-1"
            aria-hidden="true"
          >
            <PerchedBird
              color={palette.color}
              belly={palette.belly}
              flip={palette.flip}
              delayClass={index % 2 === 0 ? '' : '[animation-delay:-1.1s]'}
            />
          </div>
        )}
        {showTreeOnCard && (
          <div
            className="pointer-events-none absolute -bottom-1.5 -right-1 z-20 opacity-90"
            aria-hidden="true"
          >
            <MiniTree side="right" />
          </div>
        )}
      </>
    )
  }

  // 🌧 RAIN: Glistening wet raindrop rim along the top edge of cards
  if (weatherMode === 'rain') {
    return (
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1 rounded-t-3xl bg-gradient-to-r from-transparent via-sky-400/75 to-transparent"
        aria-hidden="true"
      />
    )
  }

  // 🌪 WIND / TORNADO: Flowing wind ribbons sweeping gracefully across the hero & EVERY Day card
  if (weatherMode === 'tornado') {
    const delays = [
      '',
      '[animation-delay:-0.9s]',
      '[animation-delay:-1.8s]',
      '[animation-delay:-0.4s]',
      '[animation-delay:-2.3s]',
      '[animation-delay:-1.3s]',
    ]
    const delay = delays[index % delays.length]

    return (
      <div
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-3xl"
        aria-hidden="true"
      >
        <CardWindGust
          delayClass={delay}
          className={variant === 'hero' ? 'absolute left-0 top-3 w-56' : 'absolute left-0 top-2'}
        />
        <CardWindGust
          delayClass="[animation-delay:-1.7s]"
          className={variant === 'hero' ? 'absolute bottom-2 left-1/3 w-64' : 'absolute bottom-2 left-0 w-36 opacity-75'}
        />
        {/* Gentle teal breezy top rim */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-teal-400/70 to-transparent" />
      </div>
    )
  }

  return null
}

export default CardWeatherDecor
