import { useState, useEffect } from 'react';
import api from '../api/axios';

interface Notification {
    id: number;
    message: string;
    type: string;
    timestamp: string;
    customer: {
        id: number;
        name: string;
    };
}

interface Customer {
    id: number;
    name: string;
    email: string;
}

const NotificationList = () => {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [newNotification, setNewNotification] = useState({ customerId: '', message: '', type: 'Info' });

    useEffect(() => {
        fetchNotifications();
        fetchCustomers();
    }, []);

    const fetchNotifications = async () => {
        try {
            const response = await api.get('/notifications');
            setNotifications(response.data);
        } catch (error) {
            console.error('Error fetching notifications:', error);
        }
    };

    const fetchCustomers = async () => {
        try {
            const response = await api.get('/customers');
            setCustomers(response.data);
        } catch (error) {
            console.error('Error fetching customers:', error);
        }
    };

    const handleCreateNotification = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newNotification.customerId) {
            alert("Please select a customer");
            return;
        }
        try {
            await api.post('/notifications', {
                message: newNotification.message,
                type: newNotification.type,
                timestamp: new Date().toISOString(),
                customer: { id: parseInt(newNotification.customerId) }
            });
            setNewNotification({ customerId: '', message: '', type: 'Info' });
            fetchNotifications();
        } catch (error) {
            console.error('Error creating notification:', error);
            alert('Error creating notification');
        }
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'Alert': return '🚨';
            case 'Reminder': return '⏰';
            default: return '💌';
        }
    };

    const getColor = (type: string) => {
        switch (type) {
            case 'Alert': return 'bg-red-100 text-red-500 border-red-200';
            case 'Reminder': return 'bg-orange-100 text-orange-500 border-orange-200';
            default: return 'bg-blue-100 text-blue-500 border-blue-200';
        }
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-4xl font-black text-white tracking-tight drop-shadow-md">
                    <span className="text-yellow-300">🔔</span> 最新消息
                </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Create Notification Form */}
                <div className="lg:col-span-1">
                    <div className="glass-card p-6 sticky top-24 bg-white">
                        <h3 className="text-2xl font-bold mb-4 text-gray-700 flex items-center gap-2">
                            <span>📣</span> Send Notice
                        </h3>
                        <form onSubmit={handleCreateNotification} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1 ml-1">To</label>
                                <select
                                    className="input-field cursor-pointer"
                                    value={newNotification.customerId}
                                    onChange={(e) => setNewNotification({ ...newNotification, customerId: e.target.value })}
                                    required
                                >
                                    <option value="">Select Friend</option>
                                    {customers.map((c) => (
                                        <option key={c.id} value={c.id}>
                                            {c.name} ({c.email})
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1 ml-1">Type</label>
                                <select
                                    className="input-field cursor-pointer"
                                    value={newNotification.type}
                                    onChange={(e) => setNewNotification({ ...newNotification, type: e.target.value })}
                                >
                                    <option value="Info">💌 Info</option>
                                    <option value="Alert">🚨 Alert</option>
                                    <option value="Reminder">⏰ Reminder</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1 ml-1">Message</label>
                                <textarea
                                    placeholder="Hello friend..."
                                    className="input-field h-24 resize-none"
                                    value={newNotification.message}
                                    onChange={(e) => setNewNotification({ ...newNotification, message: e.target.value })}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn-primary bg-gradient-to-r from-blue-400 to-indigo-400 w-full mt-4 text-lg border-blue-200 shadow-blue-200">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>

                {/* Notification List */}
                <div className="lg:col-span-2 space-y-4">
                    {notifications.map((notif) => (
                        <div key={notif.id} className="glass-card p-4 flex gap-4 hover:scale-[1.02] transition-transform bg-white">
                            <div className={`text-3xl rounded-full w-14 h-14 flex items-center justify-center shrink-0 border-2 shadow-sm ${getColor(notif.type)}`}>
                                {getIcon(notif.type)}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h4 className={`font-black text-lg ${notif.type === 'Alert' ? 'text-red-500' : 'text-gray-700'}`}>
                                        {notif.type}
                                    </h4>
                                    <span className="text-xs font-bold text-gray-300 bg-gray-50 px-2 py-1 rounded-lg">
                                        {new Date(notif.timestamp).toLocaleString()}
                                    </span>
                                </div>
                                <p className="text-gray-600 mt-1 font-medium leading-relaxed">
                                    {notif.message}
                                </p>
                                <div className="mt-3 flex items-center gap-2">
                                    <span className="text-xs font-bold text-gray-400">Sent to:</span>
                                    <span className="px-2 py-0.5 bg-blue-50 text-blue-500 rounded-md text-xs font-bold">
                                        {notif.customer?.name}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default NotificationList;
