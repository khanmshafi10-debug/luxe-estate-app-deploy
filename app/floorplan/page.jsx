'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function FloorPlanIndex() {
  const router = useRouter();
  useEffect(() => { router.replace('/floorplan/p4'); }, [router]);
  return null;
}
