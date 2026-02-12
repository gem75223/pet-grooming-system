import { useState, useEffect } from 'react';
import api from '../api/axios';

interface Pet {
    id: number;
    name: string;
    breed: string;
    type?: string;
    size?: string;
    gender?: string;
    birthday?: string;
    weight?: string;
    neutered?: string;
    note?: string;
    owner: {
        id: number;
        name: string;
    };
}

interface Customer {
    id: number;
    name: string;
}

const PetList = () => {
    const [pets, setPets] = useState<Pet[]>([]);
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [newPet, setNewPet] = useState({
        name: '',
        breed: '',
        ownerId: '',
        type: 'Dog',
        size: 'Small',
        gender: 'Male',
        birthday: '',
        weight: '',
        neutered: 'No',
        note: ''
    });

    useEffect(() => {
        fetchPets();
        fetchCustomers();
    }, []);

    const fetchPets = async () => {
        try {
            const response = await api.get('/pets');
            setPets(response.data);
        } catch (error) {
            console.error('Error fetching pets:', error);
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

    const handleCreatePet = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newPet.ownerId) {
            alert('Please select an owner');
            return;
        }
        try {
            await api.post('/pets', {
                name: newPet.name,
                breed: newPet.breed,
                type: newPet.type,
                size: newPet.size,
                gender: newPet.gender,
                birthday: newPet.birthday,
                weight: newPet.weight,
                neutered: newPet.neutered,
                note: newPet.note,
                owner: { id: parseInt(newPet.ownerId) }
            });
            setNewPet({
                name: '',
                breed: '',
                ownerId: '',
                type: 'Dog',
                size: 'Small',
                gender: 'Male',
                birthday: '',
                weight: '',
                neutered: 'No',
                note: ''
            });
            fetchPets();
            alert('Pet created successfully!');
        } catch (error) {
            console.error('Error creating pet:', error);
            alert('Error creating pet');
        }
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-4xl font-black text-white tracking-tight drop-shadow-md">
                    <span className="text-yellow-300">🐾</span> 萌寵名單
                </h2>
                <span className="bg-[#CDDC39] text-[#1D8AE7] font-bold px-4 py-1 rounded-full border-2 border-white shadow-sm">
                    {pets.length} 隻寶貝
                </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Create Pet Form */}
                <div className="lg:col-span-1">
                    <div className="glass-card p-6 sticky top-24 bg-white">
                        <h3 className="text-2xl font-bold mb-4 text-gray-700 flex items-center gap-2">
                            <span>🐶</span> Add Pet
                        </h3>
                        <form onSubmit={handleCreatePet} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1 ml-1">Matches Name</label>
                                <input
                                    type="text"
                                    placeholder="Buddy"
                                    className="input-field"
                                    value={newPet.name}
                                    onChange={(e) => setNewPet({ ...newPet, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1 ml-1">Breed</label>
                                <input
                                    type="text"
                                    placeholder="Golden Retriever"
                                    className="input-field"
                                    value={newPet.breed}
                                    onChange={(e) => setNewPet({ ...newPet, breed: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1 ml-1">Owner</label>
                                <select
                                    className="input-field cursor-pointer"
                                    value={newPet.ownerId}
                                    onChange={(e) => setNewPet({ ...newPet, ownerId: e.target.value })}
                                    required
                                >
                                    <option value="">Select Hooman</option>
                                    {customers.map((customer) => (
                                        <option key={customer.id} value={customer.id}>
                                            {customer.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <button type="submit" className="btn-primary bg-gradient-to-r from-green-400 to-teal-400 w-full mt-4 text-lg border-green-200 shadow-green-200">
                                Welcome Home!
                            </button>
                        </form>
                    </div>
                </div>

                {/* Pet List */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {pets.map((pet) => (
                        <div key={pet.id} className="glass-card p-5 group cursor-pointer bg-white relative overflow-hidden flex flex-col items-center text-center">
                            <div className="h-20 w-20 rounded-full bg-green-50 border-4 border-green-100 flex items-center justify-center text-4xl shadow-inner mb-3 group-hover:scale-110 transition-transform">
                                {['🐕', '🐩', '🐈', '🐹'][pet.id % 4]}
                            </div>

                            <h3 className="font-extrabold text-xl text-gray-800 group-hover:text-green-500 transition-colors">
                                {pet.name}
                            </h3>
                            <span className="badge bg-green-100 text-green-600 border border-green-200 mt-1">
                                {pet.breed || 'Unknown'} {pet.gender === 'Female' ? '♀️' : '♂️'}
                            </span>
                            <div className="text-xs text-gray-400 mt-2 space-y-1">
                                {pet.birthday && <div>🎂 {pet.birthday}</div>}
                                <div>⚖️ {pet.weight || '?'} kg ({pet.size})</div>
                                {pet.neutered === 'Yes' && <div className="text-pink-400">✅ Neutered</div>}
                            </div>

                            <div className="mt-4 pt-3 border-t-2 border-gray-50 w-full text-sm text-gray-400 font-bold">
                                Owned by {pet.owner?.name || 'Unknown'}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PetList;
