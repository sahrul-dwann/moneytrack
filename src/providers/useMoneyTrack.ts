import { useContext } from 'react'
import { MoneyTrackContext } from './MoneyTrackContext'

export function useMoneyTrack() {
  const context = useContext(MoneyTrackContext)

  if (!context) {
    throw new Error(
      'useMoneyTrack harus digunakan di dalam MoneyTrackProvider',
    )
  }

  return context
}