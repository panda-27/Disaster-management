import React from 'react';
import { X } from 'lucide-react';

/**
 * AlertBanner component displays a banner with a specific severity.
 * Props:
 *   - type: 'critical' | 'advisory' | 'info'
 *   - message: string (HTML allowed via dangerouslySetInnerHTML)
 *   - onClose: optional callback to dismiss the banner
 */
const AlertBanner = ({ type, message, onClose }) => {
    const typeMap = {
        critical: { icon: '⚠️' },
        advisory: { icon: '🔔' },
        info: { icon: 'ℹ️' },
    };

    return (
        <div className="alert-banner" data-type={type}>
            <span className="alert-icon" aria-hidden="true">{typeMap[type]?.icon}</span>
            <span className="alert-message" dangerouslySetInnerHTML={{ __html: message }} />
            {onClose && (
                <button className="alert-close" onClick={onClose} aria-label="Close">
                    <X size={18} />
                </button>
            )}
        </div>
    );
};

export default AlertBanner;
