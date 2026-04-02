import { Button, Message, Panel } from 'rsuite';

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'No pudimos cargar esta sección',
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <Panel bordered className="state-card">
      <Message type="error" showIcon header={title}>
        {message}
      </Message>
      {onRetry ? (
        <Button appearance="ghost" onClick={onRetry}>
          Reintentar
        </Button>
      ) : null}
    </Panel>
  );
}
