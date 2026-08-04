import { Component } from "react";
import { HeartPulse } from "lucide-react";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, info) {
        console.error("ErrorBoundary caught:", error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA] px-6" data-testid="error-boundary-fallback">
                    <div className="text-center max-w-md">
                        <span className="inline-flex w-16 h-16 rounded-full bg-teal-50 border border-teal-900/10 items-center justify-center mb-8">
                            <HeartPulse className="w-8 h-8 text-teal-700" />
                        </span>
                        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#042F2E]">Something hiccuped.</h1>
                        <p className="mt-4 text-base font-medium text-slate-600 leading-relaxed">
                            A part of the page failed to load. Please refresh — or call us at +91 89214 93297; we’re open 24 hours.
                        </p>
                        <button
                            onClick={() => window.location.reload()}
                            data-testid="error-reload-button"
                            className="mt-8 bg-teal-700 hover:bg-[#042F2E] text-white font-bold px-7 py-4 rounded-full transition-colors duration-300 active:scale-95"
                        >
                            Refresh page
                        </button>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;
