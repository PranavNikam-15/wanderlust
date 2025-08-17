const apiKey = mapApi;
const coordinates = coords.split(",").map(Number);

const map = new maplibregl.Map({
  container: 'map',
  style: `https://maps.geoapify.com/v1/styles/osm-bright/style.json?apiKey=${apiKey}`,
  center: coordinates,
  zoom: 8
});

const marker = new maplibregl.Marker({ color: 'red' })
.setLngLat(coordinates) // [lng, lat]
.setPopup(new maplibregl.Popup().setHTML(`<p>This is your marker</p>`))
.addTo(map);

map.addControl(new maplibregl.NavigationControl(), 'top-right');
map.addControl(new maplibregl.ScaleControl(), 'bottom-left');