import { useParams, Link } from 'react-router-dom';
import { carsData } from '../data/cars';

export default function CarDetail() {
    const { id } = useParams();
    const car = carsData.find(c => c.id === parseInt(id));

    if (!car) {
        return <div className="min-h-screen pt-32 text-center text-2xl dark:text-white">Voiture non trouvée</div>;
    }

    return (
        <div className="min-h-screen pt-24 pb-12 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <div className="container mx-auto px-6">
                <Link to="/cars" className="inline-flex items-center gap-2 text-turismo-navy dark:text-turismo-gold mb-8 hover:underline">
                    ← Retour au catalogue
                </Link>

                <div className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-2xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        <div className="bg-gray-100 dark:bg-gray-700 p-8 flex items-center justify-center">
                            <img src={car.image} alt={car.name} className="w-full max-w-xl object-contain drop-shadow-2xl" />
                        </div>

                        <div className="p-8 lg:p-12">
                            <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                                <div>
                                    <span className="inline-block px-3 py-1 rounded-full bg-turismo-navy/10 text-turismo-navy dark:bg-turismo-gold/20 dark:text-turismo-gold text-sm font-semibold mb-2">
                                        {car.category}
                                    </span>
                                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white">{car.name}</h1>
                                </div>
                                <div className="text-right">
                                    <div className="text-3xl font-bold text-turismo-navy dark:text-turismo-gold">{car.price}</div>
                                    <div className="text-gray-500 dark:text-gray-400">{car.priceUnit}</div>
                                </div>
                            </div>

                            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8">
                                {car.description}
                            </p>

                            <div className="grid grid-cols-2 gap-6 mb-8">
                                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50">
                                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Puissance</div>
                                    <div className="text-lg font-semibold text-gray-900 dark:text-white">{car.specs.power}</div>
                                </div>
                                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50">
                                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">0-100 km/h</div>
                                    <div className="text-lg font-semibold text-gray-900 dark:text-white">{car.specs.acceleration}</div>
                                </div>
                                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50">
                                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Transmission</div>
                                    <div className="text-lg font-semibold text-gray-900 dark:text-white">{car.specs.transmission}</div>
                                </div>
                                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50">
                                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Carburant</div>
                                    <div className="text-lg font-semibold text-gray-900 dark:text-white">{car.specs.fuel}</div>
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Équipements</h3>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                                {car.features.map((feature, index) => (
                                    <li key={index} className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                        <svg className="w-5 h-5 text-turismo-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className="w-full py-4 rounded-xl bg-turismo-navy text-white font-bold text-lg hover:bg-turismo-navy/90 transition shadow-lg shadow-turismo-navy/30 dark:bg-white dark:text-turismo-navy dark:hover:bg-gray-100">
                                Réserver ce véhicule
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
