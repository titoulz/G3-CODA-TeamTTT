import { Link } from 'react-router-dom';

export default function CarCard({ car }) {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-100 dark:border-gray-700 flex flex-col">
            <div className="relative overflow-hidden h-48 bg-gray-100 dark:bg-gray-700">
                <img src={car.image} alt={car.name} className="w-full h-full object-contain p-4 group-hover:scale-105 transition duration-500" />
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-turismo-navy dark:text-turismo-gold uppercase tracking-wider shadow-sm">
                    {car.category}
                </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-turismo-navy dark:group-hover:text-turismo-gold transition">
                        {car.name}
                    </h3>
                    <div className="text-right">
                        <div className="text-lg font-bold text-turismo-navy dark:text-turismo-gold">{car.price}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{car.priceUnit}</div>
                    </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-300 mb-6 mt-auto">
                    <div className="flex items-center gap-1">
                        <span className="text-turismo-gold">⚡</span> {car.specs.power}
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="text-turismo-gold">⏱️</span> {car.specs.acceleration}
                    </div>
                </div>
                <Link to={`/cars/${car.id}`} className="block w-full py-3 rounded-lg border-2 border-turismo-navy text-turismo-navy dark:text-white dark:border-white font-semibold hover:bg-turismo-navy hover:text-white dark:hover:bg-white dark:hover:text-turismo-navy transition duration-300 text-center">
                    Réserver
                </Link>
            </div>
        </div>
    );
}
