import { FiWifiOff, FiRefreshCw } from "react-icons/fi";

function ErrorState({ onRetry }) {

    return (

        <div className="error-state" role="alert">

            <div className="error-state-icon">
                <FiWifiOff />
            </div>

            <h2>Unable to load games</h2>

            <p>
                We're having trouble connecting to the store.
                Please try again.
            </p>

            <button
                type="button"
                className="retry-btn"
                onClick={onRetry}
            >
                <FiRefreshCw />
                Try Again
            </button>

        </div>

    );

}

export default ErrorState;