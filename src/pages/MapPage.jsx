import React from 'react';
import DisasterMap from '../components/DisasterMap';

const MapPage = () => {
    return (
        <div className="map-page">
            <header className="map-page-header">
                <div>
                    <h1>Live Disaster Map</h1>
                    <p style={{ margin: 0, color: '#666' }}>Real-time view of hazard zones and resources.</p>
                </div>
            </header>
            <DisasterMap />
        </div>
    );
};

export default MapPage;
