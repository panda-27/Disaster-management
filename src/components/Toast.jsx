import React, { useState, useEffect } from 'react';
import { X, CheckCircle, AlertTriangle, Info } from 'lucide-react';

const Toast = ({ message, type = 'info', onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => clearTimeout(timer);
    }, [onClose]);

    const getIcon = () => {
        switch (type) {
            case 'success': return <CheckCircle size={20} />;
            case 'error': return <AlertTriangle size={20} />;
            default: return <Info size={20} />;
        }
    };

    const getTypeClass = () => {
        switch (type) {
            case 'success': return 'toast-success';
            case 'error': return 'toast-error';
            default: return 'toast-info';
        }
    };

    return (
        <div className={`toast ${getTypeClass()}`}>
            <div className="toast-icon">{getIcon()}</div>
            <div className="toast-message">{message}</div>
            <button className="toast-close" onClick={onClose}><X size={16} /></button>
        </div>
    );
};

export default Toast;
