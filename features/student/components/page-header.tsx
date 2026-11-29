interface PageHeaderProps {
  kicker?: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

export default function PageHeader({ kicker, title, description, actions }: PageHeaderProps) {
  return (
    <header className='mb-8 flex animate-[rc-fade-up_0.3s_ease_both] flex-col gap-4 md:mb-8 md:flex-row md:items-end md:justify-between'>
      <div className='min-w-0'>
        {kicker ? <p className='rc-kicker mb-1'>{kicker}</p> : null}
        <h1 className='rc-page-title'>{title}</h1>
        {description ? <p className='rc-body-text mt-2 max-w-2xl'>{description}</p> : null}
      </div>
      {actions ? (
        <div className='flex w-full shrink-0 flex-col items-stretch gap-2 sm:flex-row sm:items-center md:w-auto [&>*]:w-full sm:[&>*]:w-auto'>
          {actions}
        </div>
      ) : null}
    </header>
  );
}
