import ServicePage, { serviceStaticProps } from '../components/ServicePage';

export default ServicePage;

export const getStaticProps = serviceStaticProps('tattoos', 'tattoos.json', { eyebrow: 'בהזמנה אישית' });
