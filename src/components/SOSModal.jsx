import React, { useState, useEffect } from 'react';
import { AlertTriangle, MapPin, X, CheckCircle } from 'lucide-react';
import { useToast } from './ToastProvider';

const SOSModal = ({ isOpen, onClose }) => {
    const { addToast } = useToast();
    const [step, setStep] = useState(1); // 1: Select Type, 2: Confirm/Sending, 3: Sent
    const [incidentType, setIncidentType] = useState(null);
    const [location, setLocation] = useState(null);

    useEffect(() => {
        if (isOpen) {
            // Reset state when opening
            setStep(1);
            setIncidentType(null);
            setLocation(null);

            // Mock getting location
            setTimeout(() => {
                setLocation({ lat: 34.0522, lng: -118.2437 }); // Los Angeles mock
            }, 1000);
        }
    }, [isOpen]);

    const handleIncidentSelect = (type) => {
        setIncidentType(type);
        setStep(2);
    };

    const handleConfirm = () => {
        setStep(3);
        // Simulate API call
        setTimeout(() => {
            addToast(`SOS Sent: ${incidentType} at ${location.lat}, ${location.lng}`, 'error');
            setTimeout(() => {
                onClose();
            }, 2000);
        }, 1500);
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content sos-modal">
                <button className="modal-close" onClick={onClose}><X /></button>

                {step === 1 && (
                    <>
                        <div className="modal-header">
                            <AlertTriangle size={48} className="text-danger pulse-fast" />
                            <h2>Emergency SOS</h2>
                            <p>Select the type of emergency.</p>
                        </div>
                        <div className="incident-grid">
                            {['Medical', 'Fire', 'Flood', 'Structural', 'Violence', 'Other'].map(type => (
                                <button key={type} className="btn-incident" onClick={() => handleIncidentSelect(type)}>
                                    {type}
                                </button>
                            ))}
                        </div>
                    </>
                )}

                {step === 2 && (
                    <>
                        <div className="modal-header">
                            <MapPin size={48} className="text-warning" />
                            <h2>Confirm Location</h2>
                            <p>Sharing your coordinates with authorities.</p>
                        </div>
                        <div className="location-box">
                            {location ? (
                                <p><strong>GPS:</strong> {location.lat.toFixed(4)}, {location.lng.toFixed(4)}</p>
                            ) : (
                                <p>Acquiring GPS...</p>
                            )}
                            <p><strong>Type:</strong> {incidentType}</p>
                        </div>
                        <button className="btn-large btn-danger" onClick={handleConfirm} disabled={!location}>
                            CONFIRM REQUEST
                        </button>
                    </>
                )}

                {step === 3 && (
                    <div className="modal-header">
                        <CheckCircle size={64} className="text-success" />
                        <h2>Alert Sent!</h2>
                        <p>Help is on the way. Stay calm.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SOSModal;
