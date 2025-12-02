import { Link } from 'react-router-dom';
import { carsData } from '../data/cars';
import CarCard from '../components/CarCard';

export default function Home() {
    const featuredCars = carsData.slice(0, 3);

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300">
            {/* Hero Section */}
            <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/40 z-10"></div>
                    <video autoPlay loop muted playsInline className="w-full h-full object-cover">
                        <source src="/assets/Video_de_fond_pour_site_web.mp4" type="video/mp4" />
                    </video>
                </div>

                <div className="container mx-auto px-6 relative z-20">
                    <div className="max-w-3xl animate-fade-in-up">
                        <span className="inline-block py-1 px-3 rounded-full bg-turismo-gold/20 text-turismo-gold text-sm font-semibold mb-6 border border-turismo-gold/30 backdrop-blur-sm">
                            L'Excellence Automobile
                        </span>
                        <h1 className="text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight">
                            Conduisez <span className="text-transparent bg-clip-text bg-gradient-to-r from-turismo-gold to-yellow-200">l'Exceptionnel</span>
                        </h1>
                        <p className="text-xl text-gray-200 mb-10 leading-relaxed max-w-2xl">
                            Une collection exclusive de véhicules de prestige pour des moments inoubliables.
                            Performance, élégance et sensations garanties.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/cars" className="px-8 py-4 rounded-full bg-turismo-gold text-gray-900 font-bold hover:bg-white transition duration-300 shadow-lg hover:shadow-turismo-gold/50 text-center">
                                Découvrir la flotte
                            </Link>
                            <Link to="/contact" className="px-8 py-4 rounded-full border border-white text-white font-bold hover:bg-white hover:text-gray-900 transition duration-300 backdrop-blur-sm text-center">
                                Nous contacter
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            {/* Featured Section */}
            <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
                <div className="container mx-auto px-6">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">Véhicules en Vedette</h2>
                            <div className="h-1 w-20 bg-turismo-gold rounded"></div>
                        </div>
                        <Link to="/cars" className="hidden md:flex items-center gap-2 text-turismo-navy dark:text-turismo-gold font-semibold hover:gap-3 transition-all">
                            Voir tout le catalogue <span>→</span>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredCars.map(car => (
                            <CarCard key={car.id} car={car} />
                        ))}
                    </div>

                    <div className="mt-12 text-center md:hidden">
                        <Link to="/cars" className="inline-block px-6 py-3 rounded-full border border-turismo-navy text-turismo-navy dark:border-white dark:text-white font-semibold">
                            Voir tout le catalogue
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
