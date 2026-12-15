// File origin: VS1LAB A3

/**
 * This script is a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/**
 * A class for in-memory-storage of geotags
 * 
 * Use an array to store a multiset of geotags.
 * - The array must not be accessible from outside the store.
 * 
 * Provide a method 'addGeoTag' to add a geotag to the store.
 * 
 * Provide a method 'removeGeoTag' to delete geo-tags from the store by name.
 * 
 * Provide a method 'getNearbyGeoTags' that returns all geotags in the proximity of a location.
 * - The location is given as a parameter.
 * - The proximity is computed by means of a radius around the location.
 * 
 * Provide a method 'searchNearbyGeoTags' that returns all geotags in the proximity of a location that match a keyword.
 * - The proximity constrained is the same as for 'getNearbyGeoTags'.
 * - Keyword matching should include partial matches from name or hashtag fields. 
 */
class InMemoryGeoTagStore{

    #geotags = [];

    addGeoTag(geotag) {
        this.#geotags.push(geotag);
    }

    removeGeoTag(name) {
        this.#geotags = this.#geotags.filter(tag => tag.name !== name);
    }

    getNearbyGeoTags(latitude, longitude, radius = 10) {
        const lat = parseFloat(latitude);
        const lon = parseFloat(longitude);
        const rad = parseFloat(radius);

        if (isNaN(lat) || isNaN(lon)) {
            return [...this.#geotags];  
        }

        return this.#geotags.filter(tag => {
            const dist = this.#calculateDistance(lat, lon, parseFloat(tag.latitude), parseFloat(tag.longitude));
            return dist <= rad;
        });
    }

    searchNearbyGeoTags(latitude, longitude, radius = 10, keyword = "") {
        const nearby = this.getNearbyGeoTags(latitude, longitude, radius);

        if (!keyword || keyword.trim() === "") {
            return nearby;
        }

        const lowerKeyword = keyword.toLocaleLowerCase();
        return nearby.filter(tag =>
            (tag.name && tag.name.toLocaleLowerCase().includes(lowerKeyword)) ||
            (tag.hashtag && tag.hashtag.toLocaleLowerCase().includes(lowerKeyword))
        );
    }

    // Haversine-Formel zur Berechnung der Distanz in Kilometern
    #calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371; // Erdradius in km
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
}

module.exports = InMemoryGeoTagStore
