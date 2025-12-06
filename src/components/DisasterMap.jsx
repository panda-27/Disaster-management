import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import { Shield, Truck, HeartPulse, AlertTriangle } from 'lucide-react';
import L from 'leaflet';

// Fix for default marker icon issues in React-Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const MOCK_HAZARDS = [
    { id: 1, type: 'Flood Zone', position: [51.505, -0.09], radius: 2000, color: 'red' },
    { id: 2, type: 'Fire Risk', position: [51.52, -0.12], radius: 1500, color: 'orange' },
];

const MOCK_RESOURCES = [
    { id: 1, name: 'Central Hospital', type: 'Hospital', position: [51.515, -0.1], phone: '555-0123' },
    { id: 2, name: 'City Shelter', type: 'Shelter', position: [51.51, -0.11], phone: '555-0199' },
    { id: 3, name: 'Food Bank', type: 'Supply', position: [51.49, -0.08], phone: '555-0200' },
];

const DisasterMap = () => {
    return (
        <div className="map-container-wrapper">
            <MapContainer center={[51.505, -0.09]} zoom={13} scrollWheelZoom={true} style={{ height: "100%", width: "100%" }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {/* Hazard Zones */}
                {MOCK_HAZARDS.map(hazard => (
                    <Circle
                        key={hazard.id}
                        center={hazard.position}
                        pathOptions={{ color: hazard.color, fillColor: hazard.color }}
                        radius={hazard.radius}
                    >
                        <Popup>
                            <strong>⚠️ {hazard.type}</strong> <br />
                            High danger area. proceed with caution.
                        </Popup>
                    </Circle>
                ))}

                {/* Resources */}
                {MOCK_RESOURCES.map(resource => (
                    <Marker key={resource.id} position={resource.position}>
                        <Popup>
                            <strong>{resource.name}</strong> <br />
                            Type: {resource.type} <br />
                            Phone: {resource.phone}
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default DisasterMap;
