import { Button, Stack } from 'rsuite';
import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  extra?: ReactNode;
}

export function PageHeader({
  title,
  subtitle,
  actionLabel,
  onAction,
  extra,
}: PageHeaderProps) {
  return (
    <Stack justifyContent="space-between" alignItems="flex-start" className="page-header">
      <div>
        <h1 className="page-title">{title}</h1>
        {subtitle ? <p className="page-subtitle">{subtitle}</p> : null}
      </div>
      <Stack spacing={10}>
        {extra}
        {actionLabel ? (
          <Button appearance="primary" color="orange" onClick={onAction}>
            {actionLabel}
          </Button>
        ) : null}
      </Stack>
    </Stack>
  );
}
