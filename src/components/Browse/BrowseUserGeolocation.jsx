import React, { useEffect, useState } from "react";
import {
  APIProvider,
  Map,
  Marker,
  InfoWindow,
} from "@vis.gl/react-google-maps";
import SearchBar from "../Common/SearchBar";
import SearchableDropdown from "../Common/FilterSelect";
import { COMMON_API_GET_FUNCTION } from "../../utils/Services/apifunction";
import {
  BROWSE_USER_GPS,
  GET_GPS_BY_DEVICE,
  GET_GPS_BY_SALES,
} from "../../utils/Services/apiroutes";
import moment from "moment";

const UserGeoLocation = () => {
  const YOUR_GOOGLE_MAPS_API_KEY = "AIzaSyBXyyWi-a35_8yYXuHQED56UdVXSn2HVg8";

  const [markerLocation, setMarkerLocation] = useState({
    lat: 28.64457741257207,
    lng: 77.32643187204059,
  });
  const [userActiveLocation, setUserActiveLocation] = useState([]);
  const [formdata, setformdata] = useState({
    usercall: "Device Point",
    search: moment().format("YYYY-MM-DD"),
  });
  const [options, setoptions] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);

  const handleViewGps = async () => {
    setLoading(true);
    try {
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath:
          formdata?.usercall === "Device Point"
            ? GET_GPS_BY_DEVICE
            : GET_GPS_BY_SALES,
        Type: "param",
        Data: {
          date: formdata?.search,
          userId: formdata?.booktype?.userID,
        },
        IsFullReturn: true,
      });
      setUserActiveLocation(result?.data?.object ?? []);
    } catch (err) {
      setError("Failed to fetch GPS data");
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    (async () => {
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: BROWSE_USER_GPS,
        IsFullReturn: true,
      });
      setoptions((_prev) => ({
        ..._prev,
        users: result?.data?.object,
      }));
      setformdata((_prev) => ({
        ..._prev,
        booktype: result?.data?.object?.[0],
      }));
    })();
  }, []);

  return (
    <div>
      <h1 className="text-2xl md:text-3xl text-[#000000] font-bold mb-5">
        User Geolocation
      </h1>
      <div className="block md:flex justify-between mb-2">
        <div className="flex gap-2">
          <SearchBar
            placeholder="Search by Date"
            type="date"
            searchValue={formdata?.search}
            setSearchValue={(value) =>
              setformdata((prev) => ({ ...prev, search: value?.trim() }))
            }
          />
          <SearchableDropdown
            placeholdervalue="Select User"
            onchange={(e) =>
              setformdata((prev) => ({
                ...prev,
                booktype: options?.users?.find(
                  (item) => item?.firstName === e.target.value
                ),
              }))
            }
            showSearchIcon={false}
            optionvalue={options?.users ?? []}
            selectvalue="firstName"
            FieldWidth="300px"
          />
          <SearchableDropdown
            placeholdervalue="Select User Call Type"
            onchange={(e) =>
              setformdata((prev) => ({ ...prev, usercall: e.target.value }))
            }
            optionvalue={[
              { id: 1, value: "Device Point", label: "Device Point" },
              { id: 2, value: "Call", label: "Call" },
            ]}
            showSearchIcon={false}
            selectvalue="value"
            FieldWidth="300px"
          />
        </div>
        <button className="normalbuttondesing" onClick={handleViewGps}>
          {loading ? "Loading..." : "View GPS"}
        </button>
      </div>
      {/* {error && <p className="text-red-500">{error}</p>}/ */}
      <div className="map-container">
        <APIProvider apiKey={YOUR_GOOGLE_MAPS_API_KEY}>
          <Map
            style={{ width: "100%", height: "80vh" }}
            defaultCenter={{
              lat: userActiveLocation?.[0]?.latitude
                ? Number(userActiveLocation?.[0]?.latitude)
                : 28.64457741257207,
              lng: userActiveLocation?.[0]?.longitude
                ? Number(userActiveLocation?.[0]?.longitude)
                : 77.32643187204059,
            }}
            defaultZoom={6} // Change this value to zoom out
            gestureHandling="greedy"
            disableDefaultUI={true}
          >
            {userActiveLocation?.map((item, index) => (
              <Marker
                key={index}
                position={{
                  lat: Number(item?.latitude),
                  lng: Number(item?.longitude),
                }}
                onClick={() => setSelectedLocation(item)}
              />
            ))}
            {selectedLocation && (
              <InfoWindow
                position={{
                  lat: Number(selectedLocation.latitude),
                  lng: Number(selectedLocation.longitude),
                }}
                onCloseClick={() => setSelectedLocation(null)}
              >
                <div>
                  <p>{`Latitude: ${selectedLocation.latitude}`}</p>
                  <p>{`Longitude: ${selectedLocation.longitude}`}</p>
                  {selectedLocation?.createDate && (
                    <p>
                      {moment(selectedLocation?.createDate).format(
                        "Do MMM YYYY h:mm A"
                      )}
                    </p>
                  )}
                </div>
              </InfoWindow>
            )}
          </Map>
        </APIProvider>
      </div>
    </div>
  );
};

export default UserGeoLocation;
