import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="text-center py-20">
            <div className="glass-card max-w-4xl mx-auto p-12 text-center relative overflow-hidden bg-white">

                {/* Decorative Shape resembling the avocado background in logo */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#F0F4C3] rounded-full blur-3xl -z-0 opacity-50 pointer-events-none"></div>

                <div className="relative z-10">
                    <h1 className="text-7xl font-black text-[#1D8AE7] mb-4 tracking-tight drop-shadow-sm flex items-center justify-center gap-4">
                        <span className="text-[#CDDC39] stroke-2 stroke-black">✂️</span> 悟空梨 <span className="text-[#CDDC39]">🦴</span>
                    </h1>
                    <h2 className="text-2xl font-bold text-gray-500 mb-10 tracking-widest uppercase">
                        － Wukong Pear Pet Grooming －
                    </h2>

                    <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed font-bold bg-white/80 p-4 rounded-xl shadow-sm border border-blue-100">
                        為您的毛小孩提供最專業、最可愛的美容體驗！<br />
                        剪毛、洗澡、做 SPA，讓寶貝煥然一新 ✨
                    </p>

                    <div className="flex justify-center gap-8 flex-wrap">
                        <Link to="/appointments" className="btn-primary flex items-center gap-3 text-xl px-10 py-4">
                            <span>📅</span> 立即預約
                        </Link>
                        <Link to="/customers" className="btn-secondary flex items-center gap-3 text-xl px-10 py-4">
                            <span>👥</span> 會員專區
                        </Link>
                    </div>
                </div>

                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                    <div className="p-8 rounded-[2rem] bg-blue-50 border-4 border-blue-100 hover:rotate-2 transition-transform cursor-pointer shadow-md group">
                        <div className="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300">🛁</div>
                        <div className="text-2xl font-black text-[#1D8AE7] mb-2">精緻洗澡</div>
                        <div className="text-blue-400 font-bold">泡泡 SPA & 深層清潔</div>
                    </div>
                    <div className="p-8 rounded-[2rem] bg-[#F9FBE7] border-4 border-[#E6EE9C] hover:-rotate-2 transition-transform cursor-pointer shadow-md group">
                        <div className="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300">✂️</div>
                        <div className="text-2xl font-black text-[#AFB42B] mb-2">專業修剪</div>
                        <div className="text-[#CDDC39] font-bold">日系 / 韓系 造型</div>
                    </div>
                    <div className="p-8 rounded-[2rem] bg-pink-50 border-4 border-pink-100 hover:scale-105 transition-transform cursor-pointer shadow-md group">
                        <div className="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300">🏨</div>
                        <div className="text-2xl font-black text-pink-400 mb-2">安心住宿</div>
                        <div className="text-pink-300 font-bold">像家一樣舒適</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
