import { useEffect } from "react";
import "./Toast.css";

export default function Toast({ toast, onClose }) {
    useEffect(() => {
        if (!toast) return;

        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, [toast, onClose]);

    return (
        <div className="toast-region" role="status" aria-live="polite">
            {toast && <div className="toast">{toast.message}</div>}
        </div>
    );
}