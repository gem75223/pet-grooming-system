import { useState, useEffect } from 'react';
import api from '../api/axios';

interface Appointment {
    id: number;
    startTime: string;
    endTime: string;
    serviceType: string;
    status: string;
    customer: {
        id: number;
        name: string;
    };
    pet: {
        id: number;
        name: string;
    };
}

interface Customer {
    id: number;
    name: string;
}

interface Pet {
    id: number;
    name: string;
    size: string; // Small, Medium, Large
    owner: {
        id: number;
    }
}

const AppointmentList = () => {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [pets, setPets] = useState<Pet[]>([]);

    // Form state
    const [customerId, setCustomerId] = useState('');
    const [petId, setPetId] = useState('');
    const [serviceType, setServiceType] = useState('Basic Bath');
    const [startTime, setStartTime] = useState('');

    // Estimated info
    const [estimatedDuration, setEstimatedDuration] = useState(0);

    useEffect(() => {
        fetchAppointments();
        fetchCustomers();
        fetchPets();
    }, []);

    useEffect(() => {
        calculateEstimation();
    }, [petId, serviceType]);

    const calculateEstimation = () => {
        if (!petId) {
            setEstimatedDuration(0);
            return;
        }
        const selectedPet = pets.find(p => p.id === parseInt(petId));
        if (!selectedPet) return;

        let duration = 30; // default for others
        if (serviceType === 'Basic Bath') duration = 90;
        if (serviceType === 'Full Grooming') duration = 120;

        if (selectedPet.size === 'Medium') duration += 30;
        if (selectedPet.size === 'Large') duration += 60;

        setEstimatedDuration(duration);
    };

    const fetchAppointments = async () => {
        try {
            const response = await api.get('/appointments');
            setAppointments(response.data);
        } catch (error) {
            console.error('Error fetching appointments:', error);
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

    const fetchPets = async () => {
        try {
            const response = await api.get('/pets');
            setPets(response.data);
        } catch (error) {
            console.error('Error fetching pets:', error);
        }
    };

    const handleCreateAppointment = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!customerId || !petId || !startTime) {
            alert('Please fill all fields');
            return;
        }

        try {
            // Frontend validation (optional, backend does the real check)

            await api.post('/appointments', {
                startTime: new Date(startTime).toISOString(),
                endTime: new Date(startTime).toISOString(), // Backend will overwrite this
                serviceType,
                customer: { id: parseInt(customerId) },
                pet: { id: parseInt(petId) },
                status: "Scheduled"
            });

            setCustomerId('');
            setPetId('');
            setStartTime('');
            fetchAppointments();
            alert('Appointment booked successfully!');

        } catch (error: any) {
            console.error('Error creating appointment:', error);
            if (error.response && error.response.status === 409) {
                alert('Time slot is full! Please choose another time.');
            } else {
                alert('Error creating appointment');
            }
        }
    };

    const filteredPets = pets.filter(pet => pet.owner && pet.owner.id === parseInt(customerId));

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-4xl font-black text-white tracking-tight drop-shadow-md">
                    <span className="text-yellow-300">📅</span> 預約列表
                </h2>
                <span className="bg-[#CDDC39] text-[#1D8AE7] font-bold px-4 py-1 rounded-full border-2 border-white shadow-sm">
                    {appointments.length} 筆預約
                </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Create Appointment Form */}
                <div className="lg:col-span-1">
                    <div className="glass-card p-6 sticky top-24 bg-white">
                        <h3 className="text-2xl font-bold mb-4 text-gray-700 flex items-center gap-2">
                            <span>🗓️</span> New Booking
                        </h3>
                        <form onSubmit={handleCreateAppointment} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1 ml-1">Customer</label>
                                <select
                                    className="input-field cursor-pointer"
                                    value={customerId}
                                    onChange={(e) => {
                                        setCustomerId(e.target.value);
                                        setPetId('');
                                    }}
                                    required
                                >
                                    <option value="">Select Customer</option>
                                    {customers.map((c) => (
                                        <option key={c.id} value={c.id}>
                                            {c.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1 ml-1">Pet</label>
                                <select
                                    className="input-field cursor-pointer"
                                    value={petId}
                                    onChange={(e) => setPetId(e.target.value)}
                                    required
                                    disabled={!customerId}
                                >
                                    <option value="">Select Pet</option>
                                    {filteredPets.map((p) => (
                                        <option key={p.id} value={p.id}>
                                            {p.name} ({p.size})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1 ml-1">Service</label>
                                <select
                                    className="input-field cursor-pointer"
                                    value={serviceType}
                                    onChange={(e) => setServiceType(e.target.value)}
                                >
                                    <option value="Basic Bath">🛁 Basic Bath (90m+)</option>
                                    <option value="Full Grooming">✂️ Full Grooming (120m+)</option>
                                    <option value="Nail Trim">💅 Nail Trim (30m)</option>
                                </select>
                            </div>

                            {estimatedDuration > 0 && (
                                <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 text-blue-700 text-sm">
                                    <strong>⏱️ Estimated Duration:</strong> {estimatedDuration} mins
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1 ml-1">Date & Time</label>
                                <input
                                    type="datetime-local"
                                    className="input-field cursor-pointer"
                                    value={startTime}
                                    onChange={(e) => setStartTime(e.target.value)}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn-primary bg-gradient-to-r from-purple-400 to-indigo-400 w-full mt-4 text-lg border-purple-200 shadow-purple-200">
                                Book It!
                            </button>
                        </form>
                    </div>
                </div>

                {/* Appointment List */}
                <div className="lg:col-span-2">
                    <div className="glass-card overflow-hidden bg-white p-2">
                        <table className="min-w-full">
                            <thead className="border-b-2 border-gray-100">
                                <tr>
                                    <th className="py-4 px-6 text-left text-sm font-black text-gray-400 uppercase tracking-widest">ID</th>
                                    <th className="py-4 px-6 text-left text-sm font-black text-gray-400 uppercase tracking-widest">Client</th>
                                    <th className="py-4 px-6 text-left text-sm font-black text-gray-400 uppercase tracking-widest">Service</th>
                                    <th className="py-4 px-6 text-left text-sm font-black text-gray-400 uppercase tracking-widest">Time</th>
                                    <th className="py-4 px-6 text-left text-sm font-black text-gray-400 uppercase tracking-widest">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y-2 divide-gray-50">
                                {appointments.map((appt) => (
                                    <tr key={appt.id} className="hover:bg-purple-50 transition-colors group">
                                        <td className="py-4 px-6 text-sm font-bold text-gray-400">#{appt.id}</td>
                                        <td className="py-4 px-6">
                                            <div className="text-base font-bold text-gray-700">{appt.customer?.name}</div>
                                            <div className="text-xs font-bold text-purple-400 bg-purple-50 inline-block px-2 py-0.5 rounded-full">{appt.pet?.name}</div>
                                        </td>
                                        <td className="py-4 px-6 text-sm font-bold text-gray-600">
                                            {appt.serviceType}
                                        </td>
                                        <td className="py-4 px-6 text-sm font-medium text-gray-500">{new Date(appt.startTime).toLocaleString()}</td>
                                        <td className="py-4 px-6">
                                            <span className={`px-3 py-1 rounded-full text-xs font-black border-2 ${appt.status === 'Confirmed' ? 'bg-green-100 text-green-600 border-green-200' :
                                                appt.status === 'Cancelled' ? 'bg-red-100 text-red-600 border-red-200' :
                                                    'bg-yellow-100 text-yellow-600 border-yellow-200'
                                                }`}>
                                                {appt.status.toUpperCase()}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div >
    );
};

export default AppointmentList;
