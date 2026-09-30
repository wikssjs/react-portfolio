export default function LegacyPage() { return null; }
export function getServerSideProps({ locale }) {
  return { redirect: { destination: `${locale === 'en' ? '/en' : ''}/#contact`, permanent: true } };
}
