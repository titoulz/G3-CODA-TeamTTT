import { useState } from "react";

export default function ProfileCard({ img, name, role, description }) {
    const [voirPlus, setVoirPlus] = useState(false);

    return (
        <div className="p-4 border rounded-lg shadow-sm bg-white max-w-xs flex flex-col">
            <img
                src={img}
                alt={name}
                className="w-full h-40 object-cover rounded-md"
            />

            <h2 className="text-xl font-semibold mt-3">{name}</h2>
            <p className="text-sm text-gray-600">{role}</p>

            <p className="text-gray-700 mt-2 text-sm flex-grow">
                {voirPlus
                    ? description
                    : description.slice(0, 40) + "..."}
            </p>

            <button
                onClick={() => setVoirPlus(!voirPlus)}
                className="mt-4 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer transition-colors"
            >
                {voirPlus ? "Voir moins" : "Voir plus"}
            </button>
        </div>
    );
}
