import { Loader, Panel } from 'rsuite';

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = 'Cargando información...' }: LoadingStateProps) {
  return (
    <Panel bordered className="state-card">
      <Loader center content={message} />
    </Panel>
  );
}
