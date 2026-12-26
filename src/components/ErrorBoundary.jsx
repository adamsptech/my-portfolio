import { Component } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('ErrorBoundary caught:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-cream text-charcoal flex items-center justify-center p-6">
                    <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-cream-border shadow-xl text-center">
                        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-accent-soft flex items-center justify-center text-accent">
                            <AlertTriangle className="w-8 h-8" aria-hidden="true" />
                        </div>
                        <h2 className="text-2xl font-extrabold text-charcoal mb-3">
                            Something went wrong
                        </h2>
                        <p className="text-ink-muted mb-6 text-sm leading-relaxed">
                            An unexpected error occurred while rendering this page. Please reload to try again.
                        </p>
                        <button
                            type="button"
                            onClick={() => window.location.reload()}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-charcoal hover:bg-accent text-cream text-xs font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                        >
                            <RotateCcw className="w-4 h-4" aria-hidden="true" />
                            Refresh Page
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
