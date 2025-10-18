import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Box, Heading, Text, Button } from '@chakra-ui/react';
import incidents from '../data/incidents.json';
import L from 'leaflet';

// Fix for default icon issue with webpack
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow
});

L.Marker.prototype.options.icon = DefaultIcon;


const MapPage = () => {
  const position: [number, number] = [34.0522, -118.2437]; // Default to Los Angeles

  return (
    <Box>
      <Heading mb={4}>Core Map Viewer</Heading>
      <Box height="70vh" width="100%">
        <MapContainer center={position} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          {incidents.map((incident) => (
            <Marker key={incident.id} position={[incident.location.lat, incident.location.lng]}>
              <Popup>
                <Box>
                  <Text fontWeight="bold">ID: {incident.id}</Text>
                  <Text>Type: {incident.type}</Text>
                  <Text>Date: {new Date(incident.date).toLocaleString()}</Text>
                  <Button size="sm" colorScheme="teal" mt={2}>
                    View Details
                  </Button>
                </Box>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </Box>
    </Box>
  );
};

export default MapPage;
