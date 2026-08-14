import React, { ErrorInfo, ReactNode } from 'react';
import { ShieldAlert, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
    this.handleReset = this.handleReset.bind(this);
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('PhishGuard AI - Uncaught render error:', error, info);
  }

  public handleReset() {
    this.setState({ hasError: false, error: null });
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-[#EF444430] bg-[#0A0A0B] p-8 text-center space-y-5">
            <div className="flex justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EF444415] border border-[#EF444430]">
                <ShieldAlert className="h-7 w-7 text-[#EF4444]" />
              </div>
            </div>
            <div>
              <h2 className="text-lg font-bold text-white font-mono">SYSTEM ERROR DETECTED</h2>
              <p className="text-sm text-[#888] font-sans mt-1">
                An unexpected error caused the application to crash.
              </p>
            </div>
            {this.state.error && (
              <div className="rounded-lg bg-[#EF444410] border border-[#EF444420] p-3 text-left">
                <p className="text-xs font-mono text-[#EF4444] break-all">
                  {this.state.error.message}
                </p>
              </div>
            )}
            <button
              onClick={this.handleReset}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#00F5FF] to-[#0055FF] px-5 py-2.5 text-sm font-bold font-mono text-black hover:opacity-90 transition-opacity"
            >
              <RefreshCw className="h-4 w-4" />
              RETRY
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
