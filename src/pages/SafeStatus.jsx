import React, { useState, useEffect } from 'react';
import { CheckCircle, AlertOctagon, User } from 'lucide-react';
import { useToast } from '../components/ToastProvider';

const SafeStatus = () => {
    const { addToast } = useToast();
    const [status, setStatus] = useState(() => {
        return localStorage.getItem('userSafetyStatus') || null;
    }); // 'safe' | 'danger' | null

    useEffect(() => {
        if (status) {
            localStorage.setItem('userSafetyStatus', status);
        }
    }, [status]);

    const handleSafe = () => {
        setStatus('safe');
        addToast('Status updated: You are marked as SAFE.', 'success');
        // In a real app, this would send data to backend
    };

    const handleDanger = () => {
        setStatus('danger');
        addToast('EMERGENCY ALERT SENT! Help is on the way.', 'error');
        // In a real app, this would alert authorities
    };

    return (
        <div className="status-page">
            <header className="page-header">
                <h1>Status Check</h1>
                <p className="subtitle">Let others know you are safe or request immediate help.</p>
            </header>

            <div className="status-actions">
                <button
                    className={`btn-large btn-safe ${status === 'safe' ? 'active' : ''}`}
                    onClick={handleSafe}
                >
                    <CheckCircle size={48} />
                    <span>I AM SAFE</span>
                </button>

                <button
                    className={`btn-large btn-danger ${status === 'danger' ? 'active alert-pulse' : ''}`}
                    onClick={handleDanger}
                >
                    <AlertOctagon size={48} />
                    <span>I NEED HELP</span>
                </button>
            </div>

            {status === 'safe' && (
                <div className="status-message message-success">
                    <h3>Status Updated</h3>
                    <p>Your status has been marked as SAFE. Location shared with family.</p>
                </div>
            )}

            {status === 'danger' && (
                <div className="status-message message-danger">
                    <h3>Emergency Signal Sent</h3>
                    <p>Rescue teams have been alerted to your location. Stay put if possible.</p>
                </div>
            )}

            <div className="recent-updates">
                <h2>Recent Updates</h2>
                <div className="update-item">
                    <User size={20} />
                    <div className="update-info">
                        <span className="name">Sarah J.</span> marked as <strong>Safe</strong>
                        <span className="time">2 mins ago</span>
                    </div>
                </div>
                <div className="update-item">
                    <User size={20} />
                    <div className="update-info">
                        <span className="name">Mike T.</span> marked as <strong>Safe</strong>
                        <span className="time">5 mins ago</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SafeStatus;
