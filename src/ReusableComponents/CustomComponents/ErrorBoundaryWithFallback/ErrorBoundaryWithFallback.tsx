import { useEffect } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { Button } from '@xm-package-katana-ui/buttons';
import { EIcons } from '@xm-package-katana-ui/icons';

function ErrorFallback({
  error,
  resetErrorBoundary,
}: {
  error: Error;
  resetErrorBoundary: () => void;
}) {
  console.log('Error Boundary reached');

  useEffect(() => {
    let hasReloaded = !!sessionStorage.getItem(
      'PANDORA_GUI_reloadedAfterError',
    );
    console.log(error);
    if (error.message.includes('module')) {
      hasReloaded = false;
    }

    if (!hasReloaded) {
      console.log('reload');

      sessionStorage.setItem('PANDORA_GUI_reloadedAfterError', 'true');
      window.location.reload(); // Reload the page once
    }
  }, [error]);

  return (
    <div
      role="alert"
      style={{
        padding: 16,
        display: 'flex',
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ width: 600, textAlign: 'center' }}>
        <div style={{ fontFamily: 'monospace', marginBottom: 10 }}>
          🚨 {error.message}
        </div>
        <p>
          <strong>
            An application error occured. <br />
            If the error persists please report it to the LOYALTY team.
          </strong>
        </p>
        <Button
          icon={EIcons.SYNC_ALT}
          onClick={resetErrorBoundary}
          text="Reload"
        />
      </div>
    </div>
  );
}

export function ErrorBoundaryWithFallback({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => {
        window.location.reload();
      }}
    >
      {children}
    </ErrorBoundary>
  );
}
