import ServicePage from '../components/ServicePage';
import { getServicePageProps } from '../lib/queries';

export default ServicePage;

export async function getStaticProps() {
  return { props: { ...(await getServicePageProps('tattoosPage')), eyebrow: 'בהזמנה אישית' } };
}
