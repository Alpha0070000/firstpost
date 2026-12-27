import type { Locale, Pack, Project, TrackId } from './types'
import { isVideoTrack } from './types'
import { TRACK_META } from '../templates/tracks'
import { STARTERS } from '../templates/packStarters'
import { computeTimings, estimateSeconds, formatSeconds, readingUnits } from './timing'
import { UI } from '../i18n/ui'

export function shortTopic(topic: string, locale: Locale): string {
  const max = locale === 'zh' ? 12 : 30
  const chars = [...topic.trim()]
  if (chars.length <= max) return topic.trim()
  return `${chars.slice(0, max - 1).join('')}…`
}

export function buildStarterPack(trackId: TrackId, topic: string, locale: Locale): Pack {
  const meta = TRACK_META[trackId][locale]
  const starter = STARTERS[trackId][locale]
  const resolved = topic.trim() || starter.defaultTopic
  const fill = (text: string) => text.replaceAll('{topic}', resolved)
  const short = shortTopic(resolved, locale)
  const fillCover = (text: string) => fill(text).replaceAll('{short}', short)
  return {
    anchor: meta.anchor.map((field) => ({ ...field })),
    topic: {
      title: fill(starter.topic.title),
      who: fill(starter.topic.who),
      why: fill(starter.topic.why),
      angle: fill(starter.topic.angle),
    },
    backups: starter.backups.map((b) => ({ title: fill(b.title), angle: fill(b.angle) })),
    titles: starter.titles.map(fill),
    lines: starter.lines.map((line, index) => ({
      id: `l${index + 1}`,
      role: line.role,
      text: fill(line.text),
      shotSize: line.shotSize,
      visual: line.visual === undefined ? undefined : fill(line.visual),
      subtitle: line.subtitle,
      heading: line.heading === undefined ? undefined : fill(line.heading),
    })),
    cover: {
      main: fillCover(starter.cover.main),
      sub: fillCover(starter.cover.sub),
      corner: fillCover(starter.cover.corner),
    },
    checklist: meta.checklist.map((text, index) => ({
      id: `${trackId}-c${index + 1}`,
      text,
      done: false,
    })),
  }
}

export function packToMarkdown(project: Project, locale: Locale): string {
  const ui = UI[locale]
  const meta = TRACK_META[project.trackId][locale]
  const video = isVideoTrack(project.trackId)
  const pack = project.pack
  const out: string[] = []
  out.push(`# FirstPost — ${meta.name}`)
  out.push('')
  if (project.positioning.trim()) {
    out.push(`**${ui.pack.positionLine}:** ${project.positioning.trim()}`)
    out.push('')
  }
  out.push(`## ${meta.anchorTitle}`)
  for (const field of pack.anchor) out.push(`- **${field.label}:** ${field.value}`)
  out.push('')
  out.push(`## ${ui.pack.topicTitle}`)
  out.push(`- **${ui.pack.fieldTitle}:** ${pack.topic.title}`)
  out.push(`- **${ui.pack.fieldWho}:** ${pack.topic.who}`)
  out.push(`- **${ui.pack.fieldWhy}:** ${pack.topic.why}`)
  out.push(`- **${ui.pack.fieldAngle}:** ${pack.topic.angle}`)
  out.push('')
  out.push(`### ${ui.pack.backupsTitle}`)
  pack.backups.forEach((b, i) => {
    out.push(`- **${ui.pack.backupN.replace('{n}', String(i + 1))}:** ${b.title} — ${b.angle}`)
  })
  out.push('')
  out.push(`## ${ui.pack.titlesTitle}`)
  pack.titles.forEach((title, i) => {
    const hint = ui.pack[`titleHint${i + 1}` as 'titleHint1' | 'titleHint2' | 'titleHint3']
    out.push(`${i + 1}. ${title}  _(${hint})_`)
  })
  out.push('')
  out.push(`## ${video ? ui.pack.scriptTitleVideo : ui.pack.scriptTitleArticle}`)
  if (video) {
    const timing = computeTimings(pack.lines, locale)
    pack.lines.forEach((line, i) => {
      const t = timing.lines[i]
      const meta = `${ui.role[line.role]} · ${formatSeconds(t.seconds, locale)} · ${ui.pack.startsAt.replace('{t}', formatSeconds(t.start, locale))}`
      out.push(`${i + 1}. **[${meta}]** ${line.text}`)
      const shot = [line.shotSize, line.visual].filter(Boolean).join(' — ')
      if (shot) out.push(`   - ${ui.pack.shotSize} / ${ui.pack.visual}: ${shot}`)
      if (line.subtitle) out.push(`   - ${ui.pack.subtitle}: ${line.subtitle}`)
      out.push('')
    })
    out.push(`_${ui.pack.totalVideo.replace('{total}', formatSeconds(timing.total, locale)).replace('{range}', `${meta.targetSeconds?.[0] ?? 0}–${meta.targetSeconds?.[1] ?? 0}s`)}_`)
  } else {
    let total = 0
    pack.lines.forEach((line, i) => {
      const units = readingUnits(line.text, locale)
      total += units
      out.push(`### ${i + 1}. ${line.heading ?? ''}  _(${ui.role[line.role]} · ${units} ${ui.pack.unit})_`)
      out.push('')
      out.push(line.text)
      out.push('')
    })
    out.push(`_${ui.pack.totalArticle.replace('{total}', String(total)).replace('{unit}', ui.pack.unit).replace('{range}', `${meta.targetUnits?.[0] ?? 0}–${meta.targetUnits?.[1] ?? 0}`)}_`)
  }
  out.push('')
  out.push(`## ${ui.pack.coverTitle}`)
  out.push(`- ${ui.pack.coverMain}: ${pack.cover.main}`)
  out.push(`- ${ui.pack.coverSub}: ${pack.cover.sub}`)
  out.push(`- ${ui.pack.coverCorner}: ${pack.cover.corner}`)
  out.push('')
  out.push(`## ${ui.pack.checklistTitle}`)
  for (const item of pack.checklist) out.push(`- [${item.done ? 'x' : ' '}] ${item.text}`)
  out.push('')
  return out.join('\n')
}

/** Seconds of the first line (the hook) for a video pack. */
export function hookSeconds(project: Project, locale: Locale): number {
  const first = project.pack.lines[0]
  return first ? estimateSeconds(first.text, locale) : 0
}

export function packTotals(project: Project, locale: Locale): { total: number; targetRange: string; status: 'in' | 'short' | 'long' | 'none' } {
  const meta = TRACK_META[project.trackId][locale]
  if (isVideoTrack(project.trackId)) {
    const total = computeTimings(project.pack.lines, locale).total
    const target = meta.targetSeconds
    if (!target) return { total, targetRange: '', status: 'none' }
    const status = total < target[0] ? 'short' : total > target[1] ? 'long' : 'in'
    return { total, targetRange: `${target[0]}–${target[1]}s`, status }
  }
  const total = project.pack.lines.reduce((sum, line) => sum + readingUnits(line.text, locale), 0)
  const target = meta.targetUnits
  if (!target) return { total, targetRange: '', status: 'none' }
  const status = total < target[0] ? 'short' : total > target[1] ? 'long' : 'in'
  return { total, targetRange: `${target[0]}–${target[1]}`, status }
}
