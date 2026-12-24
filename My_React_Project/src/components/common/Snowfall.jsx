import { memo } from 'react'

// Deterministic lightweight snowflake positions.
// Extra flakes carry `mobile: false` so phones stay silky smooth at 60fps.
const SNOWFLAKES = [
  { pos: 'left-[3%]', size: 'text-sm', anim: 'animate-[snowfall-right_11s_linear_0s_infinite]', opacity: 'opacity-75', char: '❄', mobile: true },
  { pos: 'left-[10%]', size: 'text-lg', anim: 'animate-[snowfall-right_16s_linear_-2s_infinite]', opacity: 'opacity-65', char: '❅', mobile: true },
  { pos: 'left-[18%]', size: 'text-[15px]', anim: 'animate-[snowfall-right_13s_linear_-1s_infinite]', opacity: 'opacity-60', char: '❆', mobile: true },
  { pos: 'left-[26%]', size: 'text-base', anim: 'animate-[snowfall-left_12s_linear_-5s_infinite]', opacity: 'opacity-75', char: '❄', mobile: true },
  { pos: 'left-[34%]', size: 'text-xl', anim: 'animate-[snowfall-left_18s_linear_-11s_infinite]', opacity: 'opacity-60', char: '❅', mobile: true },
  { pos: 'left-[42%]', size: 'text-sm', anim: 'animate-[snowfall-left_14.5s_linear_-2.5s_infinite]', opacity: 'opacity-65', char: '❆', mobile: true },
  { pos: 'left-[50%]', size: 'text-[17px]', anim: 'animate-[snowfall-left_15.5s_linear_-4.5s_infinite]', opacity: 'opacity-75', char: '❄', mobile: true },
  { pos: 'left-[58%]', size: 'text-[15px]', anim: 'animate-[snowfall-left_16.5s_linear_-10s_infinite]', opacity: 'opacity-55', char: '❅', mobile: true },
  { pos: 'left-[66%]', size: 'text-[19px]', anim: 'animate-[snowfall-right_17.5s_linear_-3.5s_infinite]', opacity: 'opacity-65', char: '❆', mobile: true },
  { pos: 'left-[74%]', size: 'text-sm', anim: 'animate-[snowfall-right_14s_linear_-0.5s_infinite]', opacity: 'opacity-75', char: '❄', mobile: true },
  { pos: 'left-[82%]', size: 'text-base', anim: 'animate-[snowfall-right_12s_linear_-9.5s_infinite]', opacity: 'opacity-65', char: '❅', mobile: true },
  { pos: 'left-[90%]', size: 'text-lg', anim: 'animate-[snowfall-right_17s_linear_-8.5s_infinite]', opacity: 'opacity-70', char: '❆', mobile: true },
  { pos: 'left-[6%]', size: 'text-[9px]', anim: 'animate-[snowfall-left_14s_linear_-4s_infinite]', opacity: 'opacity-55', char: '•', mobile: false },
  { pos: 'left-[14%]', size: 'text-[10px]', anim: 'animate-[snowfall-left_10s_linear_-7s_infinite]', opacity: 'opacity-70', char: '•', mobile: false },
  { pos: 'left-[22%]', size: 'text-[8px]', anim: 'animate-[snowfall-right_17s_linear_-9s_infinite]', opacity: 'opacity-45', char: '•', mobile: false },
  { pos: 'left-[30%]', size: 'text-[9px]', anim: 'animate-[snowfall-right_15s_linear_-3s_infinite]', opacity: 'opacity-50', char: '•', mobile: false },
  { pos: 'left-[38%]', size: 'text-[11px]', anim: 'animate-[snowfall-right_11.5s_linear_-6s_infinite]', opacity: 'opacity-70', char: '•', mobile: false },
  { pos: 'left-[46%]', size: 'text-[8px]', anim: 'animate-[snowfall-right_12.5s_linear_-8s_infinite]', opacity: 'opacity-55', char: '•', mobile: false },
  { pos: 'left-[54%]', size: 'text-[9px]', anim: 'animate-[snowfall-right_10.5s_linear_-1.5s_infinite]', opacity: 'opacity-60', char: '•', mobile: false },
  { pos: 'left-[62%]', size: 'text-[8px]', anim: 'animate-[snowfall-right_13.5s_linear_-6.5s_infinite]', opacity: 'opacity-50', char: '•', mobile: false },
  { pos: 'left-[70%]', size: 'text-[10px]', anim: 'animate-[snowfall-left_11s_linear_-7.5s_infinite]', opacity: 'opacity-70', char: '•', mobile: false },
  { pos: 'left-[78%]', size: 'text-[8px]', anim: 'animate-[snowfall-left_16s_linear_-5.5s_infinite]', opacity: 'opacity-50', char: '•', mobile: false },
  { pos: 'left-[86%]', size: 'text-[9px]', anim: 'animate-[snowfall-left_15s_linear_-2s_infinite]', opacity: 'opacity-60', char: '•', mobile: false },
  { pos: 'left-[95%]', size: 'text-[12px]', anim: 'animate-[snowfall-left_13s_linear_-6s_infinite]', opacity: 'opacity-65', char: '❄', mobile: false },
]

const Snowfall = memo(({ enabled = true }) => {
  if (!enabled) return null

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden [contain:strict] motion-reduce:hidden"
      aria-hidden="true"
    >
      {SNOWFLAKES.map((flake, idx) => (
        <span
          key={idx}
          className={`pointer-events-none fixed -top-[5vh] select-none text-sky-400/80 dark:text-sky-100 ${
            flake.mobile ? '' : 'hidden sm:inline'
          } ${flake.pos} ${flake.size} ${flake.opacity} ${flake.anim}`}
        >
          {flake.char}
        </span>
      ))}
    </div>
  )
})

Snowfall.displayName = 'Snowfall'

export default Snowfall
