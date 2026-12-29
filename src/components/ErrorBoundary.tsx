import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'Ocurrió un error inesperado en la interfaz.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#090B14] text-[#F4F5FA] flex items-center justify-center px-6">
          <div className="max-w-lg w-full bg-[#101426] hairline-border rounded-xl p-8 space-y-5">
            <p className="text-xs font-mono-tabular text-[#00E5FF]">AULEVORA — Academia Digital · Recuperación</p>
            <h1 className="text-2xl font-display font-semibold">
              Se interrumpió esta vista
            </h1>
            <p className="text-sm text-[#9BA3BE] leading-relaxed">
              Detectamos un problema temporal al renderizar la sección. Puedes recargar la aplicación para continuar navegando con normalidad.
            </p>
            <p className="text-xs font-mono-tabular text-[#9BA3BE] bg-[#090B14] p-3 rounded-lg break-words">
              {this.state.errorMessage.slice(0, 240)}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-medium rounded-lg bg-[#7653D6] hover:bg-[#8665E4] text-[#F4F5FA] transition-colors"
            >
              Recargar plataforma
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
