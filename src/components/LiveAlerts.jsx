import React from 'react';
import AlertBanner from './AlertBanner';

// Mock alerts data with new types
const MOCK_ALERTS = [
    {
        id: 1,
        type: 'critical',
        message: 'Tsunami Warning: Coastal areas evacuate immediately.',
    },
    {
        id: 2,
        type: 'advisory',
        message: 'Heavy Rainfall Alert: Potential flooding in low-lying areas.',
    },
    {
        id: 3,
        type: 'info',
        message: 'Air Quality Advisory: Moderate pollution levels.',
    },
];

const LiveAlerts = () => {
    return (
        <section className="live-alerts-container">
            <div className="section-header">
                <h2>Live Updates</h2>
                <span className="pulse-dot" />
            </div>
            <div className="alerts-list">
                {MOCK_ALERTS.map(alert => (
                    <AlertBanner
                        key={alert.id}
                        type={alert.type}
                        message={alert.message}
                    />
                ))}
            </div>
        </section>
    );
};

export default LiveAlerts;
