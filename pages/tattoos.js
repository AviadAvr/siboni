import ServicePage from '../components/ServicePage';
import { getServicePageProps } from '../lib/queries';
import { REVALIDATE_SECONDS } from '../lib/revalidate';

export default ServicePage;

export async function getStaticProps() {
  return { props: { ...(await getServicePageProps('tattoosPage')), eyebrow: 'בהזמנה אישית' }, revalidate: REVALIDATE_SECONDS };
}
