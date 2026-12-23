const SNOWFLAKES = [
  { pos: 'left-[2%]', size: 'text-sm', anim: 'animate-[snowfall-right_11s_linear_0s_infinite]', opacity: 'opacity-75', char: '❄' },
  { pos: 'left-[6%]', size: 'text-[8px]', anim: 'animate-[snowfall-left_14s_linear_-4s_infinite]', opacity: 'opacity-55', char: '•' },
  { pos: 'left-[10%]', size: 'text-lg', anim: 'animate-[snowfall-right_16s_linear_-2s_infinite]', opacity: 'opacity-65', char: '❅' },
  { pos: 'left-[14%]', size: 'text-[10px]', anim: 'animate-[snowfall-left_10s_linear_-7s_infinite]', opacity: 'opacity-70', char: '•' },
  { pos: 'left-[18%]', size: 'text-[15px]', anim: 'animate-[snowfall-right_13s_linear_-1s_infinite]', opacity: 'opacity-60', char: '❆' },
  { pos: 'left-[22%]', size: 'text-[7px]', anim: 'animate-[snowfall-right_17s_linear_-9s_infinite]', opacity: 'opacity-45', char: '•' },
  { pos: 'left-[26%]', size: 'text-base', anim: 'animate-[snowfall-left_12s_linear_-5s_infinite]', opacity: 'opacity-75', char: '❄' },
  { pos: 'left-[30%]', size: 'text-[9px]', anim: 'animate-[snowfall-right_15s_linear_-3s_infinite]', opacity: 'opacity-50', char: '•' },
  { pos: 'left-[34%]', size: 'text-xl', anim: 'animate-[snowfall-left_18s_linear_-11s_infinite]', opacity: 'opacity-60', char: '❅' },
  { pos: 'left-[38%]', size: 'text-[11px]', anim: 'animate-[snowfall-right_11.5s_linear_-6s_infinite]', opacity: 'opacity-70', char: '•' },
  { pos: 'left-[42%]', size: 'text-sm', anim: 'animate-[snowfall-left_14.5s_linear_-2.5s_infinite]', opacity: 'opacity-65', char: '❆' },
  { pos: 'left-[46%]', size: 'text-[8px]', anim: 'animate-[snowfall-right_12.5s_linear_-8s_infinite]', opacity: 'opacity-55', char: '•' },
  { pos: 'left-[50%]', size: 'text-[17px]', anim: 'animate-[snowfall-left_15.5s_linear_-4.5s_infinite]', opacity: 'opacity-75', char: '❄' },
  { pos: 'left-[54%]', size: 'text-[9px]', anim: 'animate-[snowfall-right_10.5s_linear_-1.5s_infinite]', opacity: 'opacity-60', char: '•' },
  { pos: 'left-[58%]', size: 'text-[15px]', anim: 'animate-[snowfall-left_16.5s_linear_-10s_infinite]', opacity: 'opacity-55', char: '❅' },
  { pos: 'left-[62%]', size: 'text-[7px]', anim: 'animate-[snowfall-right_13.5s_linear_-6.5s_infinite]', opacity: 'opacity-50', char: '•' },
  { pos: 'left-[66%]', size: 'text-[19px]', anim: 'animate-[snowfall-right_17.5s_linear_-3.5s_infinite]', opacity: 'opacity-65', char: '❆' },
  { pos: 'left-[70%]', size: 'text-[10px]', anim: 'animate-[snowfall-left_11s_linear_-7.5s_infinite]', opacity: 'opacity-70', char: '•' },
  { pos: 'left-[74%]', size: 'text-sm', anim: 'animate-[snowfall-right_14s_linear_-0.5s_infinite]', opacity: 'opacity-75', char: '❄' },
  { pos: 'left-[78%]', size: 'text-[8px]', anim: 'animate-[snowfall-left_16s_linear_-5.5s_infinite]', opacity: 'opacity-50', char: '•' },
  { pos: 'left-[82%]', size: 'text-base', anim: 'animate-[snowfall-right_12s_linear_-9.5s_infinite]', opacity: 'opacity-65', char: '❅' },
  { pos: 'left-[86%]', size: 'text-[9px]', anim: 'animate-[snowfall-left_15s_linear_-2s_infinite]', opacity: 'opacity-60', char: '•' },
  { pos: 'left-[90%]', size: 'text-lg', anim: 'animate-[snowfall-right_17s_linear_-8.5s_infinite]', opacity: 'opacity-70', char: '❆' },
  { pos: 'left-[94%]', size: 'text-[10px]', anim: 'animate-[snowfall-left_11.5s_linear_-4s_infinite]', opacity: 'opacity-55', char: '•' },
  { pos: 'left-[97%]', size: 'text-[13px]', anim: 'animate-[snowfall-left_13s_linear_-6s_infinite]', opacity: 'opacity-65', char: '❄' },
  { pos: 'left-[12%]', size: 'text-xs', anim: 'animate-[snowfall-right_19s_linear_-12s_infinite]', opacity: 'opacity-45', char: '❄' },
  { pos: 'left-[28%]', size: 'text-[13px]', anim: 'animate-[snowfall-left_20s_linear_-14s_infinite]', opacity: 'opacity-40', char: '•' },
  { pos: 'left-[48%]', size: 'text-xs', anim: 'animate-[snowfall-right_18.5s_linear_-13s_infinite]', opacity: 'opacity-45', char: '❅' },
  { pos: 'left-[68%]', size: 'text-[13px]', anim: 'animate-[snowfall-left_19.5s_linear_-15s_infinite]', opacity: 'opacity-40', char: '•' },
  { pos: 'left-[88%]', size: 'text-xs', anim: 'animate-[snowfall-right_21s_linear_-11.5s_infinite]', opacity: 'opacity-45', char: '❄' },
]

const Snowfall = ({ enabled = true }) => {
  if (!enabled) return null

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden motion-reduce:hidden"
      aria-hidden="true"
    >
      {SNOWFLAKES.map((flake, idx) => (
        <span
          key={idx}
          className={`pointer-events-none fixed -top-[5vh] select-none text-sky-400/75 drop-shadow-[0_0_8px_rgba(56,189,248,0.45)] will-change-transform dark:text-sky-100 dark:drop-shadow-[0_0_8px_rgba(186,230,253,0.7)] ${flake.pos} ${flake.size} ${flake.opacity} ${flake.anim}`}
        >
          {flake.char}
        </span>
      ))}
    </div>
  )
}

export default Snowfall
