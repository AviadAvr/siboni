import ServicePage, { serviceStaticProps } from '../components/ServicePage';

export default ServicePage;

export const getStaticProps = serviceStaticProps('courses', 'courses.json', { eyebrow: 'לפי דרישה' });
