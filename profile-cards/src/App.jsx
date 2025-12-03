import { users } from "./data/users";
import ProfileCard from "./components/ProfileCard";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Équipe</h1>
      <div className="flex flex-wrap gap-6 justify-center items-start">
        {users.map((user) => (
          <ProfileCard
            key={user.id}
            name={user.name}
            role={user.role}
            description={user.description}
            img={user.img}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
