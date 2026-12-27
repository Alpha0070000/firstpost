import type { Project, RunwayItem } from './types'
import type { PlanDay } from '../templates/plans'

export function stepKey(day: number, stepIndex: number): string {
  return `d${day}s${stepIndex}`
}

export const RUNWAY_LENGTH = 10

export function defaultRunway(): RunwayItem[] {
  return Array.from({ length: RUNWAY_LENGTH }, (_, index) => ({ index: index + 1, title: '', status: 'planned' as const }))
}

export function runwayPublished(runway: RunwayItem[]): number {
  return runway.filter((item) => item.status === 'published').length
}

export interface PlanProgress {
  total: number
  done: number
  /** Index of the first day with an unchecked step, or -1 when everything is checked. */
  currentDayIndex: number
  currentStepIndex: number
  dayDone: boolean[]
}

export function planProgress(project: Project, plan: PlanDay[]): PlanProgress {
  let total = 0
  let done = 0
  let currentDayIndex = -1
  let currentStepIndex = -1
  const dayDone: boolean[] = []
  plan.forEach((day, dayIndex) => {
    let allDone = true
    day.steps.forEach((_, stepIndex) => {
      total += 1
      const checked = Boolean(project.checks[stepKey(day.day, stepIndex)])
      if (checked) done += 1
      if (!checked && currentDayIndex === -1) {
        currentDayIndex = dayIndex
        currentStepIndex = stepIndex
      }
      if (!checked) allDone = false
    })
    dayDone.push(allDone)
  })
  return { total, done, currentDayIndex, currentStepIndex, dayDone }
}
