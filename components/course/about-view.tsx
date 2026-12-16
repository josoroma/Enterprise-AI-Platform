import { SourceList } from '@/components/course/source-list'
import { ExternalLink } from '@/components/layout/external-link'
import { PageContainer } from '@/components/layout/page-container'
import type { Course } from '@/lib/content/schema'
import type { Locale } from '@/lib/i18n/types'
import { ABOUT_TEXT, REPOSITORY_URL, SITE_TEXT } from '@/lib/site/constants'

type AboutViewProps = { catalog: Course[]; locale: Locale }

export const AboutView = ({ catalog, locale }: AboutViewProps) => (
  <PageContainer className='pt-12 sm:pt-20'>
    <h1 className='max-w-[18ch] text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl'>
      {SITE_TEXT.aboutHeading[locale]}
    </h1>
    <div className='mt-14 sm:mt-20'>
      {ABOUT_TEXT.map((section) => (
        <section
          key={section.id}
          aria-labelledby={`about-${section.id}`}
          className='grid grid-cols-1 gap-x-[min(3rem,5vw)] gap-y-4 border-t py-10 lg:grid-cols-12'
        >
          <h2
            id={`about-${section.id}`}
            className='text-2xl font-semibold tracking-tight text-balance lg:col-span-5'
          >
            {section.title[locale]}
          </h2>
          <div className='grid max-w-[68ch] gap-4 text-lg leading-relaxed text-pretty lg:col-span-7'>
            {section.body.map((paragraph) => (
              <p key={paragraph.en}>{paragraph[locale]}</p>
            ))}
            {section.id === 'who' ? (
              <p>
                <ExternalLink
                  href={REPOSITORY_URL}
                  locale={locale}
                  className='-my-2 inline-block py-2'
                >
                  {SITE_TEXT.repository[locale]}
                </ExternalLink>
              </p>
            ) : null}
          </div>
        </section>
      ))}
    </div>
    <section aria-labelledby='about-sources' className='border-t pt-10'>
      <h2
        id='about-sources'
        className='text-2xl font-semibold tracking-tight text-balance'
      >
        {SITE_TEXT.sources[locale]}
      </h2>
      {catalog
        .filter((course) => course.sources.length > 0)
        .map((course) => (
          <div key={course.id} className='mt-8'>
            <h3 className='pb-4 text-lg font-semibold'>
              {course.title[locale]}
            </h3>
            <SourceList sources={course.sources} locale={locale} />
          </div>
        ))}
    </section>
  </PageContainer>
)
