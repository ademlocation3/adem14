import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

const ErrorFallback: React.FC<{
  errorMessage: string;
  onRetry: () => void;
}> = ({ errorMessage, onRetry }) => {
  const { dir, t } = useLanguage();
  const friendly = errorMessage.includes('permission')
    ? t.errorBoundary.permissionMsg
    : t.errorBoundary.defaultMsg;

  return (
    <div
      dir={dir}
      className="mx-auto my-12 max-w-xl rounded-lg border border-[#E4DFD5] bg-white p-8 text-center"
    >
      <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
        {t.errorBoundary.title}
      </h2>
      <p className="mt-2 text-sm text-[#4E544E]">{friendly}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 rounded-md bg-[#1B4332] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#143326]"
      >
        {t.errorBoundary.retryBtn}
      </button>
    </div>
  );
};

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || '',
    };
  }

  componentDidCatch(error: Error) {
    console.error('ErrorBoundary caught error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorFallback
          errorMessage={this.state.errorMessage}
          onRetry={() => this.setState({ hasError: false, errorMessage: '' })}
        />
      );
    }

    return this.props.children;
  }
}
