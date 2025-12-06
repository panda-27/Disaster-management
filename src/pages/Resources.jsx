import React from 'react';
import { BookOpen, HeartPulse, Archive, Navigation, Shield } from 'lucide-react';

const Resources = () => {
    return (
        <div className="resources-page">
            <header className="resources-header">
                <h1>Emergency Resources</h1>
                <p className="subtitle">Essential guides and checklists for disaster preparedness.</p>
            </header>

            <div className="resources-grid">
                <div className="resource-card">
                    <h3><Shield size={24} /> Basic Preparedness</h3>
                    <ul>
                        <li>Create a family emergency plan</li>
                        <li>Identify safe spots in your home</li>
                        <li>Know evacuation routes</li>
                        <li>Practice emergency drills</li>
                    </ul>
                </div>

                <div className="resource-card">
                    <h3><Archive size={24} /> Emergency Kit</h3>
                    <ul>
                        <li>Water (one gallon per person per day)</li>
                        <li>Non-perishable food (3-day supply)</li>
                        <li>Flashlight and extra batteries</li>
                        <li>First aid kit & medications</li>
                    </ul>
                </div>

                <div className="resource-card">
                    <h3><BookOpen size={24} /> During a Disaster</h3>
                    <ul>
                        <li>Stay informed via radio/TV</li>
                        <li>Avoid using elevators</li>
                        <li>Shut off utilities if instructed</li>
                        <li>Text, don't talk (save network)</li>
                    </ul>
                </div>

                <div className="resource-card">
                    <h3><HeartPulse size={24} /> Volunteer & Donate</h3>
                    <ul>
                        <li><a href="#">Red Cross Donation</a></li>
                        <li><a href="#">Local Food Bank</a></li>
                        <li><a href="#">Blood Donation Centers</a></li>
                        <li><a href="#">Volunteer Registration</a></li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Resources;
