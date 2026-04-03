import axios from "axios";

export const getLocationInfo = async (lat: number, lng: number) => {
  const response = await axios.get(
    `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=` +
      process.env.GOOGLE_MAP_KEY
  );

  if (response.status === 200) {
    const results = response.data.results;

    if (results && results.length > 0) {
      const addressComponents = results[0].address_components;

      let cityName = addressComponents.find(
        (component: { types: string | string[] }) =>
          component.types.includes("locality")
      );

      if (!cityName) {
        cityName = addressComponents.find(
          (component: { types: string | string[] }) =>
            component.types.includes("postal_town")
        );
      }

      if (!cityName) {
        cityName = addressComponents.find(
          (component: { types: string | string[] }) =>
            component.types.includes("administrative_area_level_3")
        );
      }

      if (cityName) {
        return cityName.long_name;
      } else {
        return false;
      }
    } else {
      return false;
    }
  } else {
    return false;
  }
};

export const getDistanceFromGoogle = async (
  originLat: string,
  originLng: string,
  destLat: string,
  destLng: string,
  mode: any
) => {
  const url = `https://maps.googleapis.com/maps/api/distancematrix/json?units=imperial&origins=${originLat},${originLng}&destinations=${destLat},${destLng}&mode=${mode}&key=${process.env.GOOGLE_MAP_KEY}`;
  const response = await axios.get(url);
  return response?.data?.rows?.[0]?.elements?.[0];
};