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
    const tagLatInput = document.getElementById("tag-latitude");
    const tagLonInput = document.getElementById("tag-longitude");
    const discLatInput = document.getElementById("discovery-latitude");
    const discLonInput = document.getElementById("discovery-longitude");
    
    if (!tagLatInput.value || !tagLonInput.value) {
        LocationHelper.findLocation((location) => {
            tagLatInput.value = location.latitude;
            tagLonInput.value = location.longitude;
            discLatInput.value = location.latitude;
            discLonInput.value = location.longitude;

            initMapAndMarkers(location.latitude, location.longitude);
        });
    } else {
        initMapAndMarkers(tagLatInput.value, tagLonInput.value);
    }
}

function initMapAndMarkers(latitude, longitude) {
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
