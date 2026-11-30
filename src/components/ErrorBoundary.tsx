import { Component, type ErrorInfo, type ReactNode } from 'react';
import { WEDDING_DETAILS } from '../utils/wedding';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Prevents a blank white screen if an unexpected browser/WebView runtime error
 * occurs, presenting a dignified royal fallback with the core wedding details.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error handled gracefully by the royal fallback view
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="royal-navy-backdrop flex min-h-screen flex-col items-center justify-center px-6 py-12 text-center text-[#FAF6EE]">
          <div className="max-w-lg border border-[#D4AF6A]/60 bg-[#0A182D] p-8 shadow-2xl">
            <p className="font-display text-xs tracking-[0.26em] text-[#F2D9A0]">
              {WEDDING_DETAILS.invocation}
            </p>
            <h1 className="mt-4 font-serif-editorial text-4xl font-semibold text-[#F5DFAF]">
              {WEDDING_DETAILS.coupleDisplay}
            </h1>
            <p className="mt-3 font-display text-sm tracking-[0.18em] text-[#E8DFCE]">
              {WEDDING_DETAILS.dateDisplay}
            </p>
            <p className="mt-2 font-serif-editorial text-lg text-[#D8DFEA]">
              {WEDDING_DETAILS.venueName} · {WEDDING_DETAILS.venueLocation}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 border border-[#D4AF6A] bg-[#D4AF6A] px-6 py-2.5 font-display text-xs font-semibold tracking-[0.2em] uppercase text-[#071324] cursor-pointer"
            >
              Reload Invitation
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
