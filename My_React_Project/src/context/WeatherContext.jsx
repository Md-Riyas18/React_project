import { createContext, useContext } from 'react'

export const WEATHER_META = {
  snow: {
    id: 'snow',
    icon: '❄',
    leftCorner: '❄',
    rightCorner: '❅',
    label: 'Snow',
    brandColor: 'text-sky-700 hover:text-indigo-700 dark:text-sky-300 dark:hover:text-white',
    heroTitle: 'from-slate-900 via-sky-700 to-indigo-700 dark:from-white dark:via-sky-100 dark:to-cyan-200',
    leftIconColor: 'text-sky-400/65 dark:text-sky-200/45',
    rightIconColor: 'text-indigo-400/55 dark:text-cyan-200/35',
    accentText: 'text-sky-700 dark:text-sky-300',
  },
  sun: {
    id: 'sun',
    icon: '☀',
    leftCorner: '☀',
    rightCorner: '✨',
    label: 'Sun',
    brandColor: 'text-amber-600 hover:text-orange-700 dark:text-amber-300 dark:hover:text-yellow-100',
    heroTitle: 'from-amber-700 via-orange-500 to-yellow-600 dark:from-yellow-100 dark:via-amber-200 dark:to-orange-300',
    leftIconColor: 'text-amber-500/75 dark:text-amber-300/65',
    rightIconColor: 'text-orange-400/70 dark:text-yellow-200/55',
    accentText: 'text-amber-700 dark:text-amber-300',
  },
  rain: {
    id: 'rain',
    icon: '🌧',
    leftCorner: '🌧',
    rightCorner: '💧',
    label: 'Rain',
    brandColor: 'text-blue-700 hover:text-sky-800 dark:text-sky-300 dark:hover:text-blue-100',
    heroTitle: 'from-slate-800 via-blue-700 to-cyan-700 dark:from-sky-100 dark:via-blue-200 dark:to-cyan-200',
    leftIconColor: 'text-blue-500/70 dark:text-sky-300/60',
    rightIconColor: 'text-cyan-500/70 dark:text-cyan-200/55',
    accentText: 'text-blue-700 dark:text-sky-300',
  },
  tornado: {
    id: 'tornado',
    icon: '🌪',
    leftCorner: '🌪',
    rightCorner: '🍃',
    label: 'Tornado',
    brandColor: 'text-teal-700 hover:text-emerald-800 dark:text-emerald-300 dark:hover:text-teal-100',
    heroTitle: 'from-slate-800 via-teal-700 to-emerald-700 dark:from-slate-100 dark:via-teal-200 dark:to-emerald-200',
    leftIconColor: 'text-slate-500/75 dark:text-teal-200/65',
    rightIconColor: 'text-emerald-500/75 dark:text-emerald-300/60',
    accentText: 'text-teal-700 dark:text-emerald-300',
  },
}

export const WeatherContext = createContext({
  weatherMode: 'snow',
  weatherEnabled: true,
  meta: WEATHER_META.snow,
})

export const useWeather = () => useContext(WeatherContext)
