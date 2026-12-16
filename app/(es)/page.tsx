import { HomeView } from '@/components/course/home-view'
import { COURSES } from '@/lib/catalog/constants'
import { homeMetadata } from '@/lib/site/utils'

export const metadata = homeMetadata('es')

const HomePage = () => <HomeView catalog={COURSES} locale='es' />

export default HomePage
