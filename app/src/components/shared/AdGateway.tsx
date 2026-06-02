import { useEffect } from 'react';

interface AdGatewayProps {
  onContinue: () => void;
}

export function AdGateway({ onContinue }: AdGatewayProps) {
  useEffect(() => {
    onContinue();
  }, [onContinue]);

  return null;
}
