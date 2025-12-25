// ===================================
// Interactive Journey Map
// ===================================

// Coordinates for locations
const locations = {
    dca: {
        lat: 38.8512,
        lng: -77.0402,
        name: 'Washington DC (DCA)',
        icon: 'plane'
    },
    dallas: {
        lat: 32.8998,
        lng: -97.0403,
        name: 'Dallas (DFW)',
        icon: 'plane'
    },
    santiago: {
        lat: -33.4489,
        lng: -70.6693,
        name: 'Santiago, Chile',
        icon: 'location'
    },
    torresDelPaine: {
        lat: -50.9423,
        lng: -73.4068,
        name: 'Torres del Paine',
        icon: 'location'
    }
};

// Horseback route points around Torres del Paine (3-day expedition route)
// This creates a circular route showcasing the area around Torres del Paine National Park
const horsebackRoute = [
    [-50.9423, -73.4068], // Start: Torres del Paine area
    [-50.9350, -73.4000],
    [-50.9200, -73.3900],
    [-50.9050, -73.3800],
    [-50.8900, -73.3750],
    [-50.8750, -73.3700],
    [-50.8600, -73.3680],
    [-50.8450, -73.3670],
    [-50.8300, -73.3680],
    [-50.8150, -73.3720],
    [-50.8050, -73.3780],
    [-50.7980, -73.3850],
    [-50.7950, -73.3950],
    [-50.7960, -73.4050],
    [-50.8000, -73.4150],
    [-50.8080, -73.4230],
    [-50.8200, -73.4280],
    [-50.8350, -73.4300],
    [-50.8500, -73.4280],
    [-50.8650, -73.4230],
    [-50.8800, -73.4150],
    [-50.8950, -73.4050],
    [-50.9100, -73.3950],
    [-50.9250, -73.3880],
    [-50.9400, -73.3850],
    [-50.9423, -73.4068] // Return to start area
];

// Initialize map when DOM is loaded or immediately if already loaded
function initMapWhenReady() {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initJourneyMap);
    } else {
        // DOM is already loaded
        initJourneyMap();
    }
}

initMapWhenReady();

function initJourneyMap() {
    const mapContainer = document.getElementById('journeyMap');
    if (!mapContainer) return;

    // Create map centered between DC and Chile
    const map = L.map('journeyMap', {
        zoomControl: true,
        scrollWheelZoom: true,
        doubleClickZoom: true,
        boxZoom: true,
        keyboard: true,
        dragging: true,
        touchZoom: true
    }).setView([10, -50], 3);

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);

    // Custom icons
    const planeIcon = L.divIcon({
        className: 'custom-plane-icon',
        html: '✈️',
        iconSize: [40, 40],
        iconAnchor: [20, 20]
    });

    const horseIcon = L.divIcon({
        className: 'custom-horse-icon',
        html: '🐴',
        iconSize: [30, 30],
        iconAnchor: [15, 15]
    });

    const locationIcon = L.divIcon({
        className: 'custom-location-icon',
        html: '📍',
        iconSize: [35, 35],
        iconAnchor: [17, 35]
    });

    // Flight 1: DCA to Dallas
    const flight1Path = [
        [locations.dca.lat, locations.dca.lng],
        [locations.dallas.lat, locations.dallas.lng]
    ];

    const flight1 = L.polyline(flight1Path, {
        color: '#4a90e2',
        weight: 3,
        opacity: 0.8,
        dashArray: '10, 5'
    }).addTo(map);

    const flight1Mid = [
        (locations.dca.lat + locations.dallas.lat) / 2,
        (locations.dca.lng + locations.dallas.lng) / 2
    ];
    L.marker(flight1Mid, { icon: planeIcon }).addTo(map)
        .bindPopup('Flight: Washington DC → Dallas');

    // Flight 2: Dallas to Santiago
    const flight2Path = [
        [locations.dallas.lat, locations.dallas.lng],
        [locations.santiago.lat, locations.santiago.lng]
    ];

    const flight2 = L.polyline(flight2Path, {
        color: '#4a90e2',
        weight: 3,
        opacity: 0.8,
        dashArray: '10, 5'
    }).addTo(map);

    const flight2Mid = [
        (locations.dallas.lat + locations.santiago.lat) / 2,
        (locations.dallas.lng + locations.santiago.lng) / 2
    ];
    L.marker(flight2Mid, { icon: planeIcon }).addTo(map)
        .bindPopup('Flight: Dallas → Santiago');

    // Flight 3: Santiago to Torres del Paine
    const flight3Path = [
        [locations.santiago.lat, locations.santiago.lng],
        [locations.torresDelPaine.lat, locations.torresDelPaine.lng]
    ];

    const flight3 = L.polyline(flight3Path, {
        color: '#4a90e2',
        weight: 3,
        opacity: 0.8,
        dashArray: '10, 5'
    }).addTo(map);

    const flight3Mid = [
        (locations.santiago.lat + locations.torresDelPaine.lat) / 2,
        (locations.santiago.lng + locations.torresDelPaine.lng) / 2
    ];
    L.marker(flight3Mid, { icon: planeIcon }).addTo(map)
        .bindPopup('Flight: Santiago → Torres del Paine');

    // Horseback route around Torres del Paine
    const horsebackPolyline = L.polyline(horsebackRoute, {
        color: '#e74c3c',
        weight: 3,
        opacity: 0.8
    }).addTo(map);

    // Add horse icons along the horseback route (every 5th point for visual effect)
    horsebackRoute.forEach((point, index) => {
        if (index % 5 === 0) {
            L.marker(point, { icon: horseIcon }).addTo(map)
                .bindPopup(`Horseback Expedition - Day ${Math.floor(index / 5) + 1}`);
        }
    });

    // Flight 4: Torres del Paine back to Santiago (return)
    const flight4Path = [
        [locations.torresDelPaine.lat, locations.torresDelPaine.lng],
        [locations.santiago.lat, locations.santiago.lng]
    ];

    const flight4 = L.polyline(flight4Path, {
        color: '#4a90e2',
        weight: 3,
        opacity: 0.8,
        dashArray: '10, 5'
    }).addTo(map);

    const flight4Mid = [
        (locations.torresDelPaine.lat + locations.santiago.lat) / 2,
        (locations.torresDelPaine.lng + locations.santiago.lng) / 2
    ];
    L.marker(flight4Mid, { icon: planeIcon }).addTo(map)
        .bindPopup('Flight: Torres del Paine → Santiago (Return)');

    // Flight 5: Santiago to Dallas (return)
    const flight5Path = [
        [locations.santiago.lat, locations.santiago.lng],
        [locations.dallas.lat, locations.dallas.lng]
    ];

    const flight5 = L.polyline(flight5Path, {
        color: '#4a90e2',
        weight: 3,
        opacity: 0.8,
        dashArray: '10, 5'
    }).addTo(map);

    const flight5Mid = [
        (locations.santiago.lat + locations.dallas.lat) / 2,
        (locations.santiago.lng + locations.dallas.lng) / 2
    ];
    L.marker(flight5Mid, { icon: planeIcon }).addTo(map)
        .bindPopup('Flight: Santiago → Dallas (Return)');

    // Flight 6: Dallas to DCA (return)
    const flight6Path = [
        [locations.dallas.lat, locations.dallas.lng],
        [locations.dca.lat, locations.dca.lng]
    ];

    const flight6 = L.polyline(flight6Path, {
        color: '#4a90e2',
        weight: 3,
        opacity: 0.8,
        dashArray: '10, 5'
    }).addTo(map);

    const flight6Mid = [
        (locations.dallas.lat + locations.dca.lat) / 2,
        (locations.dallas.lng + locations.dca.lng) / 2
    ];
    L.marker(flight6Mid, { icon: planeIcon }).addTo(map)
        .bindPopup('Flight: Dallas → Washington DC (Return)');

    // Add location markers
    L.marker([locations.dca.lat, locations.dca.lng], { icon: locationIcon })
        .addTo(map)
        .bindPopup(`<strong>${locations.dca.name}</strong><br>Departure: March 9, 2025`);

    L.marker([locations.dallas.lat, locations.dallas.lng], { icon: planeIcon })
        .addTo(map)
        .bindPopup(`<strong>${locations.dallas.name}</strong><br>Stopover: March 9, 2025`);

    L.marker([locations.santiago.lat, locations.santiago.lng], { icon: locationIcon })
        .addTo(map)
        .bindPopup(`<strong>${locations.santiago.name}</strong><br>Arrival: March 9<br>Departure: March 12`);

    L.marker([locations.torresDelPaine.lat, locations.torresDelPaine.lng], { icon: locationIcon })
        .addTo(map)
        .bindPopup(`<strong>${locations.torresDelPaine.name}</strong><br>Arrival: March 11<br>Horseback Expedition: March 11-14<br>Explora Stay: March 14-16`);

    // Fit bounds to show entire route
    const group = new L.featureGroup([
        flight1, flight2, flight3, flight4, flight5, flight6, horsebackPolyline
    ]);
    map.fitBounds(group.getBounds().pad(0.3));

    // Add zoom controls
    L.control.zoom({
        position: 'bottomright'
    }).addTo(map);
}

