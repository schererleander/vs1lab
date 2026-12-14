// File origin: VS1LAB A2

/* eslint-disable no-unused-vars */

// This script is executed when the browser loads index.html.

// "console.log" writes to the browser's console.
// The console window must be opened explicitly in the browser.
// Try to find this output in the browser...
console.log("The geoTagging script is going to start...");

/**
 * TODO: 'updateLocation'
 * A function to retrieve the current location and update the page.
 * It is called once the page has been fully loaded.
 */
function updateLocation() {
  const latitude = document.getElementById("tag-latitude").value;
  const longitude = document.getElementById("tag-longitude").value;

  if (latitude !== "" && longitude !== "") {
    showMap(parseFloat(latitude), parseFloat(longitude));
    return;
  }

  LocationHelper.findLocation((location) => {
    document.getElementById("tag-latitude").setAttribute("value", location.latitude);
    document.getElementById("tag-longitude").setAttribute("value", location.longitude);
    document.getElementById("discovery-latitude").setAttribute("value", location.latitude);
    document.getElementById("discovery-longitude").setAttribute("value", location.longitude);

    showMap(location.latitude, location.longitude);
  });
}

function showMap(latitude, longitude) {
  // Initialize the map, remove the placeholder and update markers
  document.querySelectorAll("#map > img, #map > p, #map > span")
      .forEach((element) => element.remove());
  const tags = JSON.parse(document.getElementById("map").dataset.tags);
  const mapManager = new MapManager();
  mapManager.initMap(latitude, longitude);
  mapManager.updateMarkers(latitude, longitude, tags);
}

// Wait for the page to fully load its DOM content, then call updateLocation
document.addEventListener("DOMContentLoaded", () => {
  updateLocation();
});
