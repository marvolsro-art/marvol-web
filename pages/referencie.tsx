import type { GetServerSideProps } from 'next';

export const getServerSideProps: GetServerSideProps = async () => {
  return {
    redirect: {
      destination: '/realizacie',
      statusCode: 301,
    },
  };
};

export default function ReferencieRedirect() {
  return null;
}
