import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import { weddingData } from "@/data/weddingData";

type VenueKey = "shadi" | "home";

const createPinIcon = (tooltip: string) =>
  L.divIcon({
    className: "im-pin-wrapper",
    html: `<div class="im-pin-wrap"><span class="im-pin-tooltip">${tooltip}</span><div class="im-pin-drop"><span></span></div></div>`,
    iconSize: [148, 60],
    iconAnchor: [74, 54],
    popupAnchor: [0, -48],
  });

const buildPopupHtml = (venueKey: VenueKey) => {
  const venue = weddingData.venues[venueKey];
  const venueEvents = weddingData.events.filter((e) => e.venueId === venueKey);
  const eventsList = venueEvents
    .map(
      (ev) =>
        `<li><strong>${ev.name}</strong> · ${ev.shortDate}, ${ev.time}</li>`,
    )
    .join("");
  return `
    <div class="im-popup-card">
      <h4>${venue.shortTitle}</h4>
      <p>${venue.address}</p>
      <ul class="im-popup-events">${eventsList}</ul>
      <div class="im-popup-actions">
        <a class="primary" href="${venue.googleMapsUrl}" target="_blank" rel="noreferrer">Directions</a>
        <a class="outline" href="https://www.google.com/maps?q=${venue.lat},${venue.lng}" target="_blank" rel="noreferrer">Google Maps</a>
      </div>
    </div>
  `;
};

const POPUP_OPTIONS: L.PopupOptions = {
  maxWidth: 232,
  minWidth: 196,
  autoPan: true,
  keepInView: true,
  autoPanPaddingTopLeft: L.point(16, 16),
  autoPanPaddingBottomRight: L.point(16, 56),
};

export const VenueMap = () => {
  const [activeVenue, setActiveVenue] = useState<VenueKey>("shadi");
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Partial<Record<VenueKey, L.Marker>>>({});
  const userSwitchedRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: [25.5626, 82.5945],
      zoom: 13,
      scrollWheelZoom: false,
      zoomControl: false,
    });

    // Place zoom controls bottom-right so they NEVER overlap top popups or left pin labels
    L.control.zoom({ position: "bottomright" }).addTo(map);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);

    const shadiMarker = L.marker([weddingData.venues.shadi.lat, weddingData.venues.shadi.lng], {
      icon: createPinIcon("Shadi Venue"),
    })
      .addTo(map)
      .bindPopup(buildPopupHtml("shadi"), POPUP_OPTIONS);

    const homeMarker = L.marker([weddingData.venues.home.lat, weddingData.venues.home.lng], {
      icon: createPinIcon("Home Events"),
    })
      .addTo(map)
      .bindPopup(buildPopupHtml("home"), POPUP_OPTIONS);

    markersRef.current = { shadi: shadiMarker, home: homeMarker };
    mapRef.current = map;

    const t = window.setTimeout(() => {
      map.invalidateSize();
      map.fitBounds(
        [
          [weddingData.venues.shadi.lat, weddingData.venues.shadi.lng],
          [weddingData.venues.home.lat, weddingData.venues.home.lng],
        ],
        { padding: [54, 54], maxZoom: 14 },
      );
    }, 260);

    return () => {
      window.clearTimeout(t);
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !userSwitchedRef.current) return;
    const venue = weddingData.venues[activeVenue];
    // Shift map center slightly north so the popup above the pin has plenty of headroom
    map.setView([venue.lat + 0.0085, venue.lng], 14, { animate: true });
    window.setTimeout(() => {
      markersRef.current[activeVenue]?.openPopup();
    }, 260);
  }, [activeVenue]);

  const handleSelectVenue = (key: VenueKey) => {
    userSwitchedRef.current = true;
    setActiveVenue(key);
  };

  const currentVenue = weddingData.venues[activeVenue];

  return (
    <aside className="im-map-card" aria-label="Wedding venues map">
      <div className="im-map-switcher" role="tablist" aria-label="Select wedding venue">
        <button
          type="button"
          role="tab"
          aria-selected={activeVenue === "shadi"}
          className={`im-map-tab ${activeVenue === "shadi" ? "is-active" : ""}`}
          onClick={() => handleSelectVenue("shadi")}
        >
          Shadi Venue
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeVenue === "home"}
          className={`im-map-tab ${activeVenue === "home" ? "is-active" : ""}`}
          onClick={() => handleSelectVenue("home")}
        >
          Home Ceremonies
        </button>
      </div>

      <div className="im-leaflet-wrap">
        <div ref={containerRef} className="im-leaflet-canvas" />
      </div>

      <div className="im-map-info-bar">
        <div>
          <strong>{currentVenue.shortTitle}</strong>
          <p>{currentVenue.address}</p>
        </div>
        <a
          href={currentVenue.googleMapsUrl}
          target="_blank"
          rel="noreferrer"
          className="im-map-dir-btn"
        >
          Directions
        </a>
      </div>
    </aside>
  );
};
