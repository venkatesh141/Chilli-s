import { useState, useEffect } from 'react';

/**
 * A component that displays error messages with auto-dismiss functionality
 */
const ErrorDisplay = ({ message, onDismiss }) => {

    useEffect(() => {
        const timer = setTimeout(() => {
            onDismiss();
        }, 5000);

        return () => clearTimeout(timer);
    }, [message, onDismiss]);

    if (!message) return null;

    return (
        <div
            style={{
                position: 'fixed',
                top: '20px',
                right: '20px',
                zIndex: 1050,
                minWidth: '280px',
                maxWidth: '380px'
            }}
        >
            <div
                className="shadow rounded-4 p-3"
                style={{
                    background: 'linear-gradient(135deg, #ff9a9e, #fad0c4)',
                    color: '#2c2c2c'
                }}
            >
                <div className="d-flex justify-content-between align-items-start">
                    <strong>Error</strong>
                    <button
                        onClick={onDismiss}
                        className="btn btn-sm btn-close"
                    />
                </div>

                <div className="mt-2">
                    <span>{message}</span>
                </div>

                {/* Progress bar */}
                <div
                    className="mt-3"
                    style={{
                        height: '4px',
                        width: '100%',
                        background: 'rgba(0,0,0,0.1)',
                        borderRadius: '2px',
                        overflow: 'hidden'
                    }}
                >
                    <div
                        style={{
                            height: '100%',
                            width: '100%',
                            background: 'linear-gradient(90deg, #667eea, #764ba2)',
                            animation: 'shrink 5s linear forwards'
                        }}
                    />
                </div>
            </div>

            {/* Inline keyframes */}
            <style>
                {`
                  @keyframes shrink {
                    from { width: 100%; }
                    to { width: 0%; }
                  }
                `}
            </style>
        </div>
    );
};

/**
 * Custom hook for error handling
 */
export const useError = () => {

    const [errorMessage, setErrorMessage] = useState(null);

    const showError = (message) => {
        setErrorMessage(message);
    };

    const dismissError = () => {
        setErrorMessage(null);
    };

    return {
        ErrorDisplay: () => (
            <ErrorDisplay
                message={errorMessage}
                onDismiss={dismissError}
            />
        ),
        showError,
        dismissError
    };
};

export default ErrorDisplay;
