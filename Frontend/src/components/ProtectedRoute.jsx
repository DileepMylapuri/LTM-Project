import React from 'react';

const ProtectedRoutes = ({ title, value, icon }) => {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-amber-100 flex items-center space-x-4 hover:shadow-md transition-shadow">
            <div className="p-3 bg-amber-50 rounded-lg text-2xl">
                {icon}
            </div>
            <div>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">{title}</p>
                <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
            </div>
        </div>
    );
};

export default ProtectedRoutes; // <--- MUST HAVE THIS LINE