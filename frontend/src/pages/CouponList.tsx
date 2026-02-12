import { useState, useEffect } from 'react';
import api from '../api/axios';

interface Coupon {
    code: string;
    discountPercentage: number;
    expiryDate: string;
}

const CouponList = () => {
    const [coupons, setCoupons] = useState<Coupon[]>([]);
    const [newCoupon, setNewCoupon] = useState({ code: '', discountPercentage: '', expiryDate: '' });

    useEffect(() => {
        fetchCoupons();
    }, []);

    const fetchCoupons = async () => {
        try {
            const response = await api.get('/coupons');
            setCoupons(response.data);
        } catch (error) {
            console.error('Error fetching coupons:', error);
        }
    };

    const handleCreateCoupon = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/coupons', {
                code: newCoupon.code,
                discountPercentage: parseFloat(newCoupon.discountPercentage),
                expiryDate: newCoupon.expiryDate ? new Date(newCoupon.expiryDate).toISOString() : null
            });
            setNewCoupon({ code: '', discountPercentage: '', expiryDate: '' });
            fetchCoupons();
        } catch (error) {
            console.error('Error creating coupon:', error);
            alert('Error creating coupon');
        }
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-4xl font-black text-white tracking-tight drop-shadow-md">
                    <span className="text-yellow-300">🎫</span> 優惠券
                </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Create Coupon Form */}
                <div className="lg:col-span-1">
                    <div className="glass-card p-6 sticky top-24 bg-white">
                        <h3 className="text-2xl font-bold mb-4 text-gray-700 flex items-center gap-2">
                            <span>✨</span> Create Promo
                        </h3>
                        <form onSubmit={handleCreateCoupon} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1 ml-1">Code</label>
                                <input
                                    type="text"
                                    placeholder="SUMMER2026"
                                    className="input-field font-mono uppercase text-lg"
                                    value={newCoupon.code}
                                    onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1 ml-1">Discount (%)</label>
                                <input
                                    type="number"
                                    placeholder="20"
                                    className="input-field"
                                    value={newCoupon.discountPercentage}
                                    onChange={(e) => setNewCoupon({ ...newCoupon, discountPercentage: e.target.value })}
                                    required
                                    step="0.1"
                                    min="0"
                                    max="100"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1 ml-1">Expiry Date</label>
                                <input
                                    type="datetime-local"
                                    className="input-field cursor-pointer"
                                    value={newCoupon.expiryDate}
                                    onChange={(e) => setNewCoupon({ ...newCoupon, expiryDate: e.target.value })}
                                />
                            </div>
                            <button type="submit" className="btn-primary bg-gradient-to-r from-yellow-400 to-orange-400 w-full mt-4 text-lg border-yellow-200 shadow-yellow-200">
                                Mint Coupon!
                            </button>
                        </form>
                    </div>
                </div>

                {/* Coupon List */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {coupons.map((coupon) => (
                        <div key={coupon.code} className="glass-card p-6 relative overflow-hidden group hover:rotate-1 transition-transform duration-300 bg-white border-dashed border-4 border-yellow-200">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity rotate-12">
                                <span className="text-8xl">🏷️</span>
                            </div>
                            <div className="relative z-10 text-center">
                                <h3 className="font-black text-3xl text-gray-700 font-mono tracking-wide mb-2">{coupon.code}</h3>
                                <div className="bg-yellow-100 text-yellow-600 rounded-xl py-2 px-4 inline-block transform -rotate-2">
                                    <span className="text-4xl font-black">
                                        {coupon.discountPercentage}% OFF
                                    </span>
                                </div>
                                {coupon.expiryDate && (
                                    <p className="text-gray-400 text-xs font-bold mt-4 uppercase tracking-widest">
                                        Expires: {new Date(coupon.expiryDate).toLocaleDateString()}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CouponList;
