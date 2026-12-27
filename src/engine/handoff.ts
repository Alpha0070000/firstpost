import type { Locale, Project } from './types'
import { isVideoTrack } from './types'
import { TRACK_META } from '../templates/tracks'
import { computeTimings, formatSeconds, readMinutes, readingUnits } from './timing'
import { UI } from '../i18n/ui'

export interface HandoffBundle {
  brief: string
  json: string
  filenameBase: string
}

export function handoffFilenameBase(project: Project): string {
  const slug = project.positioning
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 24)
  return `firstpost-${project.trackId}${slug ? `-${slug}` : ''}-handoff`
}

/**
 * A plain-Markdown brief the user can paste into their own AI agent to prepare
 * the production work. Built only from the project's own content.
 */
export function buildHandoffBrief(project: Project, locale: Locale): string {
  const h = UI[locale].handoff
  const meta = TRACK_META[project.trackId][locale]
  const video = isVideoTrack(project.trackId)
  const pack = project.pack
  const out: string[] = []
  out.push(`# ${h.briefTitle} — ${meta.name}`)
  out.push('')
  out.push(h.intro)
  out.push('')
  out.push(`## ${h.sections.rules}`)
  for (const rule of h.rules) out.push(`- ${rule}`)
  out.push('')
  out.push(`## ${h.sections.positioning}`)
  out.push(project.positioning.trim() || '—')
  out.push('')
  out.push(`## ${meta.anchorTitle}`)
  for (const field of pack.anchor) out.push(`- **${field.label}:** ${field.value}`)
  out.push('')
  out.push(`## ${h.sections.topic}`)
  out.push(`- ${UI[locale].pack.fieldTitle}: ${pack.topic.title}`)
  out.push(`- ${UI[locale].pack.fieldWho}: ${pack.topic.who}`)
  out.push(`- ${UI[locale].pack.fieldWhy}: ${pack.topic.why}`)
  out.push(`- ${UI[locale].pack.fieldAngle}: ${pack.topic.angle}`)
  out.push('')
  out.push(`## ${h.sections.titles}`)
  pack.titles.forEach((title, index) => out.push(`${index + 1}. ${title}`))
  out.push('')

  if (video) {
    const timing = computeTimings(pack.lines, locale)
    const target = meta.targetSeconds
    out.push(`## ${h.sections.scriptVideo}`)
    out.push('')
    out.push(`${h.total}: ${formatSeconds(timing.total, locale)}${target ? ` (${h.target}: ${target[0]}–${target[1]}s)` : ''} — ${h.timingNote}`)
    out.push('')
    pack.lines.forEach((line, index) => {
      const t = timing.lines[index]
      out.push(`${index + 1}. **[${UI[locale].role[line.role]} · ${formatSeconds(t.seconds, locale)}]** ${line.text}`)
      const shot = [line.shotSize, line.visual].filter(Boolean).join(' — ')
      if (shot) out.push(`   - ${h.shot}: ${shot}`)
      if (line.subtitle) out.push(`   - ${UI[locale].pack.subtitle}: ${line.subtitle}`)
    })
    out.push('')
  } else {
    const total = pack.lines.reduce((sum, line) => sum + readingUnits(line.text, locale), 0)
    out.push(`## ${h.sections.scriptArticle}`)
    out.push('')
    out.push(`${h.total}: ${total} ${UI[locale].pack.unit} · ${h.readingTime}: ${readMinutes(total, locale)} ${UI[locale].handoff.minutes}`)
    out.push('')
    pack.lines.forEach((line, index) => {
      out.push(`### ${index + 1}. ${line.heading ?? ''} _(${UI[locale].role[line.role]})_`)
      out.push('')
      out.push(line.text)
      out.push('')
    })
  }

  out.push(`## ${h.sections.cover}`)
  out.push(`- ${UI[locale].pack.coverMain}: ${pack.cover.main}`)
  out.push(`- ${UI[locale].pack.coverSub}: ${pack.cover.sub}`)
  out.push(`- ${UI[locale].pack.coverCorner}: ${pack.cover.corner}`)
  out.push('')
  out.push(`## ${h.sections.checklist}`)
  for (const item of pack.checklist) out.push(`- [${item.done ? 'x' : ' '}] ${item.text}`)
  out.push('')
  return out.join('\n')
}

/** Machine-readable storyboard / outline for an agent or a script. */
export function buildStoryboardJson(project: Project, locale: Locale): string {
  const meta = TRACK_META[project.trackId][locale]
  const video = isVideoTrack(project.trackId)
  const pack = project.pack
  const base = {
    app: 'FirstPost',
    schema: 'firstpost.handoff.v1',
    locale,
    track: project.trackId,
    trackName: meta.name,
    positioning: project.positioning,
    anchor: pack.anchor,
    topic: pack.topic,
    backups: pack.backups,
    titles: pack.titles,
    cover: pack.cover,
    checklist: pack.checklist,
  }
  if (video) {
    const timing = computeTimings(pack.lines, locale)
    return JSON.stringify(
      {
        ...base,
        timing: { unit: 'seconds', totalSeconds: timing.total, targetSeconds: meta.targetSeconds ?? null },
        lines: pack.lines.map((line, index) => ({
          index: index + 1,
          role: line.role,
          text: line.text,
          estimatedSeconds: timing.lines[index].seconds,
          startsAtSeconds: timing.lines[index].start,
          shot: { size: line.shotSize ?? '', onScreen: line.visual ?? '', onScreenWords: line.subtitle ?? '' },
        })),
      },
      null,
      2,
    )
  }
  const total = pack.lines.reduce((sum, line) => sum + readingUnits(line.text, locale), 0)
  return JSON.stringify(
    {
      ...base,
      reading: { unit: locale === 'zh' ? 'characters' : 'words', totalUnits: total, estimatedMinutes: readMinutes(total, locale), targetUnits: meta.targetUnits ?? null },
      sections: pack.lines.map((line, index) => ({
        index: index + 1,
        role: line.role,
        heading: line.heading ?? '',
        draft: line.text,
        units: readingUnits(line.text, locale),
      })),
    },
    null,
    2,
  )
}

export function buildHandoff(project: Project, locale: Locale): HandoffBundle {
  return { brief: buildHandoffBrief(project, locale), json: buildStoryboardJson(project, locale), filenameBase: handoffFilenameBase(project) }
}
