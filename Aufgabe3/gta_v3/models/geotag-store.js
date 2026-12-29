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
class InMemoryGeoTagStore {
  #store = [];

  addGeoTag(tag) {
    this.#store.push(tag);
  }

  removeGeoTag(name) {
    const remaining = [];
    for (const tag of this.#store) {
      if (tag.name !== name) {
        remaining.push(tag);
      }
    }
    this.#store = remaining;
  }

  getNearbyGeoTags(latitude, longitude, proximity) {
    const nearby = [];
    for (const point of this.#store) {
      const deltaLatitude = point.latitude - latitude;
      const deltaLongitude = point.longitude - longitude;
      const distance = Math.sqrt(deltaLatitude * deltaLatitude + deltaLongitude * deltaLongitude);
      if (distance <= proximity) {
        nearby.push(point);
      }
    }
    return nearby;
  }

  searchNearbyGeoTags(latitude, longitude, proximity, keyword) {
    const term = keyword.toLowerCase();
    const match = [];
    const nearby = this.getNearbyGeoTags(latitude, longitude, proximity);
    for (const point of nearby) {
      if (point.name.toLowerCase().includes(term) || point.hashtag.toLowerCase().includes(term)) {
        match.push(point);
      }
    }
    return match;
  }
}

module.exports = InMemoryGeoTagStore;
