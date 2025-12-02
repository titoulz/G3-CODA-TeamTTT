export default function Footer() {
    return (
        <footer className="bg-white dark:bg-gray-900 py-12 border-t border-gray-100 dark:border-gray-800 transition-colors duration-300">
            <div className="container mx-auto px-6 text-center">
                <div className="text-2xl font-bold text-turismo-navy dark:text-white mb-4 flex items-center justify-center gap-2">
                    <span className="text-turismo-navy dark:text-turismo-gold">✦</span> 3T
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-8">L'excellence automobile à votre service.</p>
                <div className="text-sm text-gray-500 dark:text-gray-500">
                    &copy; 2024 3T. Tous droits réservés.
                </div>
            </div>
        </footer>
    );
}
