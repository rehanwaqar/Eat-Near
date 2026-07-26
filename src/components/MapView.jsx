import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";

import { useEffect } from "react";
import restaurants from "../Data/restaurants";

function ChangeMapView({ selectedRestaurant }) {
  const map = useMap();

  useEffect(() => {
    if (selectedRestaurant) {
      map.flyTo(
        [
          selectedRestaurant.coordinates.lat,
          selectedRestaurant.coordinates.lng,
        ],
        15,
      );
    }
  }, [selectedRestaurant, map]);

  return null;
}

function MapView({ selectedRestaurant }) {
  return (
    <div className="flex-1">
      <MapContainer
        center={[17.385, 78.4867]}
        zoom={13}
        style={{
          height: "100vh",
          width: "100%",
        }}
      >
        <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />


        <ChangeMapView selectedRestaurant={selectedRestaurant} />

        {restaurants.map((restaurant) => (
          <Marker
            key={restaurant.id}
            position={[restaurant.coordinates.lat, restaurant.coordinates.lng]}
          >
            <Popup>
              <div>
                <h2 className="font-bold">{restaurant.name}</h2>

                <p>⭐ {restaurant.rating}</p>

                <p>{restaurant.cuisine}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default MapView;
