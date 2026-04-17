interface PageHeaderProps {
  kicker?: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

export default function PageHeader({ kicker, title, description, actions }: PageHeaderProps) {
  return (
    <section className='mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
      <div className='space-y-2'>
        {kicker ? (
          <p className='rc-kicker'>{kicker}</p>
        ) : null}
        <h1 className='rc-page-title'>{title}</h1>
        {description ? (
          <p className='rc-body-text max-w-2xl'>{description}</p>
        ) : null}
      </div>
      {actions ? (
        <div className='flex shrink-0 flex-wrap items-center gap-2'>{actions}</div>
      ) : null}
    </section>
  );
}
