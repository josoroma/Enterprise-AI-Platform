import { AboutView } from '@/components/course/about-view'
import { COURSES } from '@/lib/catalog/constants'
import { aboutMetadata } from '@/lib/site/utils'

export const metadata = aboutMetadata('en')

const AboutPage = () => <AboutView catalog={COURSES} locale='en' />

export default AboutPage
