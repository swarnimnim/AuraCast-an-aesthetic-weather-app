import React from 'react';
import { AlertTriangle, RefreshCw, X } from 'lucide-react';

interface ErrorAlertProps {
  message: string;
  onRetry?: () => void;
  onDismiss?: () => void;
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({ message, onRetry, onDismiss }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 mb-6">
      <div className="flex items-center justify-between p-4 rounded-2xl bg-rose-500/20 border border-rose-400/40 backdrop-blur-md text-rose-100 shadow-md">
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-rose-300 shrink-0" />
          <p className="text-sm font-medium">{message}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {onRetry && (
            <button
              onClick={onRetry}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-rose-500/30 hover:bg-rose-500/40 text-rose-100 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Retry
            </button>
          )}
          {onDismiss && (
            <button
              onClick={onDismiss}
              className="p-1.5 hover:bg-rose-500/30 rounded-lg text-rose-300 transition-colors"
              title="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
