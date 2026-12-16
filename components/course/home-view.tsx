import { CatalogCourse } from '@/components/course/catalog-course'
import { PageContainer } from '@/components/layout/page-container'
import type { Course } from '@/lib/content/schema'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { CATALOG_ID, SITE_TEXT } from '@/lib/site/constants'

type HomeViewProps = { catalog: Course[]; locale: Locale }

export const HomeView = ({ catalog, locale }: HomeViewProps) => {
  const alone = catalog.length === 1
  return (
    <PageContainer className='pt-16 sm:pt-24 lg:pt-32'>
      <h1 className='max-w-[16ch] text-4xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl'>
        {SITE_TEXT.homeHeading[locale]}
      </h1>
      <p className='mt-6 max-w-[60ch] text-lg leading-relaxed text-pretty sm:mt-8 sm:text-xl sm:leading-relaxed'>
        {SITE_TEXT.homeLead[locale]}
      </p>
      <section
        id={CATALOG_ID}
        aria-labelledby='catalog-title'
        className='pt-16 sm:pt-24'
      >
        <h2
          id='catalog-title'
          className={cn(
            alone ? 'sr-only' : 'pb-8 text-3xl font-semibold tracking-tight',
          )}
        >
          {SITE_TEXT.catalog[locale]}
        </h2>
        <div className={cn(!alone && 'grid gap-x-16 gap-y-16 md:grid-cols-2')}>
          {catalog.map((course) => (
            <CatalogCourse
              key={course.id}
              course={course}
              alone={alone}
              locale={locale}
            />
          ))}
        </div>
      </section>
    </PageContainer>
  )
}
