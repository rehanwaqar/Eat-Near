import { useState, useEffect } from "react";

import NavBar from "./components/NavBar";
import SideBar from "./components/SideBar";
import MapView from "./components/MapView";
import Login from "./components/Login";

function App() {
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const [location, setLocation] = useState("Detecting...");

  const [coordinates, setCoordinates] = useState(null);

  const [user, setUser] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const getUserLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        setCoordinates({
          lat,
          lng,
        });

        fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
        )
          .then((res) => res.json())

          .then((data) => {
            console.log(data);

            const city =
              data.address.city ||
              data.address.town ||
              data.address.village ||
              data.address.state_district ||
              data.address.suburb ||
              "Unknown";

            setLocation(city);
          });
      },

      (error) => {
        console.log(error);

        setLocation("Location denied");
      },
    );
  };

  useEffect(() => {
    if (user) {
      getUserLocation();
    }
  }, [user]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  if (!user) {
    return <Login setUser={setUser} />;
  }

  // Main application

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white">
      <NavBar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="flex">
        <SideBar
          setSelectedRestaurant={setSelectedRestaurant}
          location={location}
        />

        <MapView
          selectedRestaurant={selectedRestaurant}
          coordinates={coordinates}
        />
      </div>
    </div>
  );
}

export default App;
