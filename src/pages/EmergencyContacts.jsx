import React from 'react';
import { Phone, Shield, Truck, HeartPulse } from 'lucide-react';
import { useToast } from '../components/ToastProvider';

const EmergencyContacts = () => {
    const { addToast } = useToast();

    const handleCall = (number, service) => {
        addToast(`Dialing ${service} (${number})...`, 'info');
    };

    return (
        <div className="contacts-page">
            <header className="page-header">
                <h1>Emergency Contacts</h1>
                <p className="subtitle">Quick access to essential emergency services.</p>
            </header>

            <div className="contacts-grid">
                <div className="contact-card urgent">
                    <div className="contact-icon">
                        <Shield size={32} />
                    </div>
                    <div className="contact-info">
                        <h3>Police / Emergency</h3>
                        <p className="description">For immediate threats and crimes.</p>
                        <a href="tel:911" className="btn btn-call" onClick={() => handleCall('911', 'Police')}>Call 911</a>
                    </div>
                </div>

                <div className="contact-card urgent">
                    <div className="contact-icon">
                        <Truck size={32} />
                    </div>
                    <div className="contact-info">
                        <h3>Fire Department</h3>
                        <p className="description">For fires and rescue operations.</p>
                        <a href="tel:911" className="btn btn-call" onClick={() => handleCall('911', 'Fire Dept')}>Call 911</a>
                    </div>
                </div>

                <div className="contact-card urgent">
                    <div className="contact-icon">
                        <HeartPulse size={32} />
                    </div>
                    <div className="contact-info">
                        <h3>Ambulance / Medical</h3>
                        <p className="description">For medical emergencies.</p>
                        <a href="tel:911" className="btn btn-call" onClick={() => handleCall('911', 'Ambulance')}>Call 911</a>
                    </div>
                </div>

                <div className="contact-card info">
                    <div className="contact-icon">
                        <Phone size={32} />
                    </div>
                    <div className="contact-info">
                        <h3>Disaster Hotline</h3>
                        <p className="description">FEMA / Local Disaster Management Resources.</p>
                        <a href="tel:1-800-621-3362" className="btn btn-call outline" onClick={() => handleCall('1-800-621-3362', 'Hotline')}>1-800-621-3362</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmergencyContacts;
