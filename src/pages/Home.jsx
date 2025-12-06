
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle } from 'lucide-react';
import LiveAlerts from '../components/LiveAlerts';
import SOSModal from '../components/SOSModal';
import AlertBanner from '../components/AlertBanner';

const Home = () => {
    const [isSOSOpen, setIsSOSOpen] = useState(false);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <h1>Disaster Response &amp; Safety</h1>
                <p>Real-time alerts, safety checks, and emergency resources for your community.</p>
                <div className="hero-actions">
                    <button className="btn-hero btn-danger" onClick={() => setIsSOSOpen(true)}>
                        <AlertCircle className="icon" /> Emergency SOS
                    </button>
                    <Link to="/safe-status" className="btn-hero btn-primary">
                        <CheckCircle className="icon" /> I am Safe
                    </Link>
                </div>
            </section>

            <SOSModal isOpen={isSOSOpen} onClose={() => setIsSOSOpen(false)} />
            <LiveAlerts />

            {/* Alert Banners at bottom */}
            <AlertBanner
                type="critical"
                message="FLASH FLOOD WARNING: Evacuate Zone A Immediately. Nearest Shelter: <strong>Riverbank Shelter</strong>"
            />
            <AlertBanner type="advisory" message="HIGH WINDS ALERT: Secure outdoor objects. Stay indoors." />
            <AlertBanner
                type="info"
                message="AID STATION OPEN: Water/Medical supplies available at <strong>Community Center</strong> starting 10:00 AM."
            />
        </div>
    );
};

export default Home;
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle } from 'lucide-react';
import LiveAlerts from '../components/LiveAlerts';
import SOSModal from '../components/SOSModal';
import AlertBanner from '../components/AlertBanner';

const Home = () => {
    const [isSOSOpen, setIsSOSOpen] = useState(false);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <h1>Disaster Response &amp; Safety</h1>
                <p>Real-time alerts, safety checks, and emergency resources for your community.</p>
                <div className="hero-actions">
                    <button className="btn-hero btn-danger" onClick={() => setIsSOSOpen(true)}>
                        <AlertCircle className="icon" /> Emergency SOS
                    </button>
                    <Link to="/safe-status" className="btn-hero btn-primary">
                        <CheckCircle className="icon" /> I am Safe
                    </Link>
                </div>
            </section>

            <SOSModal isOpen={isSOSOpen} onClose={() => setIsSOSOpen(false)} />
            <LiveAlerts />

            {/* Alert Banners at bottom */}
            <AlertBanner
                type="critical"
                message="FLASH FLOOD WARNING: Evacuate Zone A Immediately. Nearest Shelter: <strong>Riverbank Shelter</strong>"
            />
            <AlertBanner type="advisory" message="HIGH WINDS ALERT: Secure outdoor objects. Stay indoors." />
            <AlertBanner
                type="info"
                message="AID STATION OPEN: Water/Medical supplies available at <strong>Community Center</strong> starting 10:00 AM."
            />
        </div>
    );
};

export default Home;
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle } from 'lucide-react';
import LiveAlerts from '../components/LiveAlerts';
import SOSModal from '../components/SOSModal';
import AlertBanner from '../components/AlertBanner';

const Home = () => {
    const [isSOSOpen, setIsSOSOpen] = useState(false);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <h1>Disaster Response &amp; Safety</h1>
                <p>Real-time alerts, safety checks, and emergency resources for your community.</p>
                <div className="hero-actions">
                    <button className="btn-hero btn-danger" onClick={() => setIsSOSOpen(true)}>
                        <AlertCircle className="icon" /> Emergency SOS
                    </button>
                    <Link to="/safe-status" className="btn-hero btn-primary">
                        <CheckCircle className="icon" /> I am Safe
                    </Link>
                </div>
            </section>

            <SOSModal isOpen={isSOSOpen} onClose={() => setIsSOSOpen(false)} />
            <LiveAlerts />

            {/* Alert Banners at bottom */}
            <AlertBanner
                type="critical"
                message="FLASH FLOOD WARNING: Evacuate Zone A Immediately. Nearest Shelter: <strong>Riverbank Shelter</strong>"
            />
            <AlertBanner type="advisory" message="HIGH WINDS ALERT: Secure outdoor objects. Stay indoors." />
            <AlertBanner
                type="info"
                message="AID STATION OPEN: Water/Medical supplies available at <strong>Community Center</strong> starting 10:00 AM."
            />
        </div>
    );
};

export default Home;
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle } from 'lucide-react';
import LiveAlerts from '../components/LiveAlerts';
import SOSModal from '../components/SOSModal';
import AlertBanner from '../components/AlertBanner';

const Home = () => {
    const [isSOSOpen, setIsSOSOpen] = useState(false);

    return (
        <div className="home-page">
            {/* Local Status and Alert Banners */}
            <AlertBanner
                type="critical"
                message="FLASH FLOOD WARNING: Evacuate Zone A Immediately. Nearest Shelter: <strong>Riverbank Shelter</strong>"
            />
            <AlertBanner type="advisory" message="HIGH WINDS ALERT: Secure outdoor objects. Stay indoors." />
            <AlertBanner
                type="info"
                message="AID STATION OPEN: Water/Medical supplies available at <strong>Community Center</strong> starting 10:00 AM."
            />

            {/* Hero Section */}
            <section className="hero-section">
                <h1>Disaster Response &amp; Safety</h1>
                <p>Real-time alerts, safety checks, and emergency resources for your community.</p>
                <div className="hero-actions">
                    <button className="btn-hero btn-danger" onClick={() => setIsSOSOpen(true)}>
                        <AlertCircle className="icon" /> Emergency SOS
                    </button>
                    <Link to="/safe-status" className="btn-hero btn-primary">
                        <CheckCircle className="icon" /> I am Safe
                    </Link>
                </div>
            </section>

            <SOSModal isOpen={isSOSOpen} onClose={() => setIsSOSOpen(false)} />
            <LiveAlerts />
        </div>
    );
};

export default Home;

