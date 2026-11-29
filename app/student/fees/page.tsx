import { CheckCircle2, Clock3, CreditCard, Download, ShieldCheck, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { studentFeeData } from '@/features/student/data/student-resource-data';
import PageHeader from '@/features/student/components/page-header';
import { getStudentPageMetadata, getStudentResource } from '@/features/student/lib/student-content';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

function installmentBadge(status: string) {
  if (status === 'overdue') {
    return (
      <span className='rc-badge rc-badge-danger gap-1.5'>
        <TriangleAlert className='h-3 w-3' aria-hidden='true' />
        Overdue
      </span>
    );
  }

  return (
    <span className='rc-badge rc-badge-muted gap-1.5'>
      <Clock3 className='h-3 w-3' aria-hidden='true' />
      Pending
    </span>
  );
}

export const metadata = getStudentPageMetadata('fees');

export default function StudentFeesPage() {
  const data = getStudentResource<typeof studentFeeData>('fees');

  return (
    <div className='space-y-6 md:space-y-8'>
      <PageHeader
        kicker='Fee Management'
        title='Fee Collection'
        description='Track installment status, payment history, and secure settlement actions in one place.'
      />

      <Card className='overflow-hidden'>
        <CardContent className='flex min-h-[72px] items-stretch gap-0 p-0'>
          <span className='w-[3px] shrink-0 self-stretch bg-[var(--rc-heading)]' aria-hidden='true' />
          <div className='flex flex-1 flex-wrap items-center gap-3 p-4'>
            <TriangleAlert className='h-5 w-5 shrink-0 text-[var(--rc-heading)]' aria-hidden='true' />
            <div className='min-w-0 flex-1'>
              <p className='text-sm font-semibold text-[var(--rc-heading)]'>Fee Overdue Notice</p>
              <p className='text-xs text-[var(--rc-body)]'>
                Installment payment is pending. Please settle before the due date to avoid a late penalty.
              </p>
            </div>
            <p className='text-sm font-semibold text-[var(--rc-heading)] rc-tabular'>
              {currency.format(data.overdueAmount)} overdue
            </p>
          </div>
        </CardContent>
      </Card>

      <div className='grid gap-4 xl:grid-cols-4'>
        <Card className='xl:col-span-2'>
          <CardHeader className='pb-2'>
            <CardTitle>Total Course Fee</CardTitle>
          </CardHeader>
          <CardContent className='space-y-4'>
            <p className='text-4xl font-bold text-[var(--rc-subheading)] rc-tabular'>{currency.format(data.totalFee)}</p>
            <div className='grid gap-2 md:grid-cols-2'>
              <div className='rounded-[8px] bg-[var(--rc-surface-soft)] p-3'>
                <p className='rc-micro'>Paid Amount</p>
                <p className='mt-1 text-xl font-semibold text-[var(--rc-subheading)] rc-tabular'>
                  {currency.format(data.paidAmount)}
                </p>
              </div>
              <div className='rounded-[8px] bg-[var(--rc-surface-muted)] p-3'>
                <p className='rc-micro'>Remaining</p>
                <p className='mt-1 text-xl font-semibold text-[var(--rc-subheading)] rc-tabular'>
                  {currency.format(data.remaining)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='pb-2'>
            <CardTitle>Next Due Date</CardTitle>
          </CardHeader>
          <CardContent className='space-y-3'>
            <p className='text-2xl font-bold text-[var(--rc-subheading)]'>{data.nextDueDate}</p>
            <Progress value={data.completionPercent} label='Fee completion' />
            <p className='rc-micro rc-tabular'>{data.completionPercent}% of total fee collected</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='pb-2'>
            <CardTitle>Payment Security</CardTitle>
          </CardHeader>
          <CardContent className='space-y-3'>
            <div className='grid h-11 w-11 place-items-center rounded-full bg-[var(--rc-surface-muted)] text-[var(--rc-heading)]'>
              <ShieldCheck className='h-5 w-5' aria-hidden='true' />
            </div>
            <p className='text-sm text-[var(--rc-body)]'>
              All transactions are encrypted and compliant with PCI-DSS standards.
            </p>
            <Button className='w-full'>
              <CreditCard className='h-4 w-4' aria-hidden='true' />
              Pay Now
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className='grid gap-4 xl:grid-cols-[2fr_1fr]'>
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Installments</CardTitle>
          </CardHeader>
          <CardContent className='space-y-3'>
            {data.installments.map((item) => (
              <div
                key={item.id}
                className='flex flex-wrap items-center justify-between gap-3 rounded-[10px] bg-[var(--rc-surface-soft)] p-3 [box-shadow:var(--rc-ring)_0px_0px_0px_1px]'
              >
                <div>
                  <p className='text-sm font-semibold text-[var(--rc-subheading)]'>{item.label}</p>
                  <p className='rc-micro mt-0.5'>Due: {item.dueDate}</p>
                </div>
                <div className='text-right'>
                  <p className='text-sm font-semibold text-[var(--rc-subheading)] rc-tabular'>
                    {currency.format(item.amount)}
                  </p>
                  <div className='mt-1'>{installmentBadge(item.status)}</div>
                </div>
              </div>
            ))}
            <Button className='w-full'>Pay Now via UPI / Razorpay</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent History</CardTitle>
          </CardHeader>
          <CardContent className='space-y-3 p-0'>
            <div className='hidden md:block'>
              <Table
                containerClassName='max-h-[340px] overflow-y-auto'
                ariaLabel='Payment history'
                keyboardNavigation
              >
                <TableHeader className='sticky top-0 z-10 bg-[var(--rc-surface)]'>
                  <TableRow>
                    <TableHead>Ref / Date</TableHead>
                    <TableHead className='text-right'>Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.history.map((entry) => (
                    <TableRow key={entry.ref}>
                      <TableCell>
                        <p className='text-xs font-semibold text-[var(--rc-subheading)]'>{entry.ref}</p>
                        <p className='rc-micro mt-0.5'>{entry.date}</p>
                      </TableCell>
                      <TableCell className='text-right'>
                        <div className='inline-flex items-center gap-1 text-sm font-semibold text-[var(--rc-heading)] rc-tabular'>
                          <CheckCircle2 className='h-3.5 w-3.5' aria-hidden='true' />
                          {currency.format(entry.amount)}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className='space-y-2 p-4 md:hidden'>
              {data.history.map((entry) => (
                <div
                  key={entry.ref}
                  className='rounded-[8px] bg-[var(--rc-surface-soft)] p-3 [box-shadow:var(--rc-ring)_0px_0px_0px_1px]'
                >
                  <p className='text-sm font-semibold text-[var(--rc-subheading)]'>{entry.ref}</p>
                  <p className='rc-micro mt-0.5'>{entry.date}</p>
                  <p className='mt-1 text-sm font-semibold text-[var(--rc-heading)] rc-tabular'>
                    {currency.format(entry.amount)}
                  </p>
                </div>
              ))}
            </div>

            <div className='p-4'>
              <Button variant='ghost' className='w-full'>
                <Download className='h-4 w-4' aria-hidden='true' />
                Download Complete Ledger
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
