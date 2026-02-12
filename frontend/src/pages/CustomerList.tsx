import { useState, useEffect } from 'react';
import api from '../api/axios';

interface Customer {
    id: number;
    name: string;
    email: string;
    phone: string;
    birthday?: string;
    address?: string;
    lineId?: string;
    note?: string;
    primaryContact?: string;
}

const CustomerList = () => {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [newCustomer, setNewCustomer] = useState({
        name: '',
        email: '',
        phone: '',
        password: 'password',
        birthday: '',
        address: '',
        lineId: '',
        note: '',
        primaryContact: 'Phone'
    });

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = async () => {
        try {
            const response = await api.get('/customers');
            setCustomers(response.data);
        } catch (error) {
            console.error('Error fetching customers:', error);
        }
    };

    const handleCreateCustomer = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/customers', newCustomer);
            setNewCustomer({
                name: '',
                email: '',
                phone: '',
                password: 'password',
                birthday: '',
                address: '',
                lineId: '',
                note: '',
                primaryContact: 'Phone'
            });
            fetchCustomers();
            alert('Customer created successfully!');
        } catch (error: any) {
            console.error('Error creating customer:', error);
            if (error.response && error.response.data && error.response.data.error) {
                alert(`Error: ${error.response.data.error}`);
            } else {
                alert('Failed to create customer. Please try again.');
            }
        }
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-4xl font-black text-white tracking-tight drop-shadow-md">
                    <span className="text-yellow-300">👥</span> 快樂顧客
                </h2>
                <span className="bg-[#CDDC39] text-[#1D8AE7] font-bold px-4 py-1 rounded-full border-2 border-white shadow-sm">
                    {customers.length} 位好友
                </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Create Customer Form */}
                <div className="lg:col-span-1">
                    <div className="glass-card p-6 sticky top-24 bg-white">
                        <h3 className="text-2xl font-bold mb-4 text-gray-700 flex items-center gap-2">
                            <span>✨</span> New Friend
                        </h3>
                        <form onSubmit={handleCreateCustomer} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1 ml-1">Name</label>
                                <input
                                    type="text"
                                    placeholder="Bunny Hopkins"
                                    className="input-field"
                                    value={newCustomer.name}
                                    onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1 ml-1">Email</label>
                                <input
                                    type="email"
                                    placeholder="bunny@carrot.com"
                                    className="input-field"
                                    value={newCustomer.email}
                                    onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1 ml-1">Phone</label>
                                <input
                                    type="text"
                                    placeholder="0912-345-678"
                                    className="input-field"
                                    value={newCustomer.phone}
                                    onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                                />
                            </div>
                            <button type="submit" className="btn-primary w-full mt-4 text-lg">
                                Add Friend!
                            </button>
                        </form>
                    </div>
                </div>

                {/* Customer List */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {customers.map((customer) => (
                        <div key={customer.id} className="glass-card p-5 group cursor-pointer bg-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-100 rounded-bl-full -mr-10 -mt-10 z-0"></div>
                            <div className="relative z-10 flex items-start justify-between">
                                <div>
                                    <h3 className="font-bold text-xl text-gray-800 group-hover:text-pink-500 transition-colors">
                                        {customer.name}
                                    </h3>
                                    <p className="text-gray-400 text-sm font-medium">{customer.email}</p>
                                </div>
                                <div className="h-12 w-12 rounded-full bg-pink-100 border-2 border-pink-200 flex items-center justify-center text-xl shadow-sm">
                                    {['🐱', '🐶', '🐰', '🐹'][customer.id % 4]}
                                </div>
                            </div>
                            <div className="relative z-10 mt-4 pt-4 border-t-2 border-gray-50 flex items-center justify-between text-sm text-gray-400 font-bold">
                                <span>#{customer.id}</span>
                                <div className="flex flex-col items-end">
                                    <span>{customer.primaryContact === 'LINE' ? '💬' : '📞'} {customer.phone || customer.lineId || '---'}</span>
                                    {customer.birthday && <span className="text-xs text-pink-300">🎂 {customer.birthday}</span>}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div >
    );
};

export default CustomerList;
