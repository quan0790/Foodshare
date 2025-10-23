import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');

    // Fetch user info
    const fetchData = async () => {
      try {
        const resUser = await api.get('/auth/me', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(resUser.data);

        // Fetch user's food items
        const resFoods = await api.get('/foods', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFoods(resFoods.data);
        setLoading(false);
      } catch (err) {
        // Token invalid or server error
        localStorage.removeItem('token');
        navigate('/login');
      }
    };

    fetchData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-blue-600">
            Welcome, {user?.name}!
          </h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        <h2 className="text-2xl font-semibold mb-4">Your Food Items</h2>
        {foods.length === 0 ? (
          <p className="text-gray-600">No food items found. Add some!</p>
        ) : (
          <ul className="space-y-3">
            {foods.map((food) => (
              <li
                key={food._id}
                className="border p-4 rounded-lg flex justify-between items-center"
              >
                <span className="font-medium">{food.name}</span>
                <span className="text-gray-500">${food.price}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
