import { Skeleton } from '@/components/ui/skeleton';

export default function StudentLoading() {
  return (
    <div className='space-y-4'>
      <Skeleton className='h-8 w-64' />
      <Skeleton className='h-32 w-full' />
      <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
        <Skeleton className='h-24 w-full' />
        <Skeleton className='h-24 w-full' />
        <Skeleton className='h-24 w-full' />
        <Skeleton className='h-24 w-full' />
      </div>
      <Skeleton className='h-72 w-full' />
      <Skeleton className='h-72 w-full' />
    </div>
  );
}
