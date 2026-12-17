import type { GetServerSideProps } from 'next';

export const getServerSideProps: GetServerSideProps = async () => {
  return {
    redirect: {
      destination: '/realizacie',
      permanent: false,
    },
  };
};

export default function ReferencieRedirect() {
  return null;
}
