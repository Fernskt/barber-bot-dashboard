import { Button, Panel } from 'rsuite';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <Panel bordered className="state-card">
      <h3>{title}</h3>
      <p>{description}</p>
      {actionLabel ? (
        <Button appearance="primary" color="orange" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </Panel>
  );
}
