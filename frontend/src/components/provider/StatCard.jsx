import { Link } from 'react-router-dom';

const StatCard = ({ icon, title, value, linkTo, linkText, colorClass }) => {
    const IconComponent = icon;

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col justify-between">
            <div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClass}`}>
                    <IconComponent size={24} className="text-white" />
                </div>
                <p className="mt-4 text-sm font-medium text-slate-500">{title}</p>
                <p className="text-3xl font-bold text-slate-800">{value}</p>
            </div>
            {linkTo && (
                <Link to={linkTo} className="mt-4 text-sm font-semibold text-sky-600 hover:text-sky-700">
                    {linkText} &rarr;
                </Link>
            )}
        </div>
    );
};

export default StatCard;