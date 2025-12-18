"use client";

import { useRouter } from 'next/navigation';
import PortalLogin from '../../../components/portal/PortalLogin/PortalLogin';

export default function LoginPage() {
  const router = useRouter();

  const handleSuccess = () => {
    router.push('/portal/overview');
  };

  return (
    <div className="relative z-10 p-6 max-w-7xl mx-auto">
      <PortalLogin onSuccess={handleSuccess} />
    </div>
  );
}
