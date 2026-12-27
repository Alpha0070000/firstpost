import { useStore } from '../state/context'
import { SOURCES } from '../i18n/ui'

export function About() {
  const { lang, ui } = useStore()
  const a = ui.about
  return (
    <article className="about">
      <h1>{a.title}</h1>

      <section>
        <h2>{a.storyTitle}</h2>
        {a.story.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section>
        <h2>{a.howTitle}</h2>
        {a.how.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section>
        <h2>{a.honestyTitle}</h2>
        {a.honesty.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section>
        <h2>{a.methodTitle}</h2>
        <p>{a.methodIntro}</p>
        <ul className="source-list">
          {SOURCES.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noreferrer noopener">
                {lang === 'zh' ? source.zh : source.en}
                <span className="sr-only"> {a.newTab}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>{a.privacyTitle}</h2>
        <p>{a.privacy}</p>
      </section>

      <section>
        <h2>{a.buildTitle}</h2>
        <p>{a.build}</p>
      </section>
    </article>
  )
}
