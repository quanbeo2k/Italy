import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Compass, Headphones, MapPin, Navigation } from 'lucide-react';
import { ITALY_GEOJSON } from '../data/italyGeoJson';
import type { ChapterId, ItalyLocation } from '../types/italy';
import { ImageCredit } from './ImageCredit';

interface InteractiveMapSectionProps {
  locations: ItalyLocation[];
  selectedLocationId: string;
  onSelectLocation: (locationId: string) => void;
  onNavigateToChapter: (chapterId: ChapterId) => void;
  onNarrateStop: (stopId: string) => void;
}

export function InteractiveMapSection({
  locations,
  selectedLocationId,
  onSelectLocation,
  onNavigateToChapter,
  onNarrateStop,
}: InteractiveMapSectionProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.CircleMarker>>({});
  const onSelectLocationRef = useRef(onSelectLocation);
  onSelectLocationRef.current = onSelectLocation;

  const hasMountedFlyRef = useRef(false);
  const [tileError, setTileError] = useState(false);

  const selectedLocation =
    locations.find((loc) => loc.id === selectedLocationId) ?? locations[0];

  // Initialize Leaflet map once on mount centered on full Italy overview
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const map = L.map(container, {
      center: [42.6, 12.4],
      zoom: 6,
      minZoom: 5,
      maxZoom: 14,
      scrollWheelZoom: false,
    });

    // Offline-safe Italy silhouette layer so the boot shape renders even without internet or on file://
    L.geoJSON(ITALY_GEOJSON, {
      style: {
        color: '#008C45',
        weight: 1.5,
        fillColor: '#F3ECE0',
        fillOpacity: 0.9,
      },
    }).addTo(map);

    // Esri World Street Map works reliably without Referer headers (unlike tile.openstreetmap.org on file://)
    const tiles = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, TomTom, FAO, NOAA, USGS',
        maxZoom: 18,
      }
    );
    tiles.on('tileerror', () => setTileError(true));
    tiles.on('tileload', () => setTileError(false));
    tiles.addTo(map);

    locations.forEach((loc) => {
      const marker = L.circleMarker([loc.lat, loc.lng], {
        radius: loc.id === selectedLocationId ? 11 : 8,
        fillColor: loc.id === selectedLocationId ? '#CD212A' : '#008C45',
        color: '#FAF8F5',
        weight: 2.5,
        opacity: 1,
        fillOpacity: 0.95,
      }).addTo(map);

      marker.bindTooltip(loc.name, {
        direction: 'top',
        offset: [0, -8],
      });

      marker.on('click', () => {
        onSelectLocationRef.current(loc.id);
      });

      markersRef.current[loc.id] = marker;
    });

    mapInstanceRef.current = map;
    map.invalidateSize();

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        map.invalidateSize();
      });
      resizeObserver.observe(container);
    }

    return () => {
      resizeObserver?.disconnect();
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current = {};
      hasMountedFlyRef.current = false;
    };
  }, [locations]);

  // Update active marker styling & fly to selected location on user/programmatic selection
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    locations.forEach((loc) => {
      const marker = markersRef.current[loc.id];
      if (!marker) return;
      const isSelected = loc.id === selectedLocationId;
      marker.setStyle({
        radius: isSelected ? 12 : 8,
        fillColor: isSelected ? '#CD212A' : '#008C45',
        color: isSelected ? '#C9A84C' : '#FAF8F5',
        weight: isSelected ? 3 : 2,
      });
      if (isSelected) {
        marker.bringToFront();
      }
    });

    if (!hasMountedFlyRef.current) {
      hasMountedFlyRef.current = true;
      return;
    }

    if (selectedLocation) {
      map.invalidateSize();
      const reduceMotion = window.matchMedia?.(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      map.flyTo([selectedLocation.lat, selectedLocation.lng], 7, {
        duration: reduceMotion ? 0 : 0.85,
      });
    }
  }, [selectedLocationId, selectedLocation, locations]);

  const handleResetView = () => {
    const map = mapInstanceRef.current;
    if (!map) return;
    map.invalidateSize();
    const reduceMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    map.flyTo([42.6, 12.4], 6, { duration: reduceMotion ? 0 : 0.75 });
  };

  return (
    <section
      id="map"
      className="scroll-mt-24 border-b border-stone-200 bg-[#FAF8F5] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#008C45]/10 px-3 py-1 text-xs font-semibold tracking-wider text-[#008C45] uppercase">
              <Compass className="h-3.5 w-3.5" />
              Bản đồ nước Ý tương tác
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
              Định vị Hành trình trên Đất nước Hình Chiếc Ủng
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-stone-600 sm:text-base">
              Phóng to, thu nhỏ hoặc chạm vào từng ghim thành phố để xem điểm
              nhấn địa danh và kích hoạt hướng dẫn viên thuyết minh ngay tại
              chỗ.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetView}
            className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 transition-colors hover:border-[#C9A84C] hover:text-[#1A1A1A]"
          >
            <Navigation className="h-3.5 w-3.5" />
            Toàn cảnh nước Ý
          </button>
        </div>

        {/* Location quick selector pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {locations.map((loc) => {
            const active = loc.id === selectedLocationId;
            return (
              <button
                key={loc.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectLocation(loc.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#CD212A] text-white shadow-sm'
                    : 'border border-stone-300 bg-white text-stone-700 hover:border-[#C9A84C]'
                }`}
              >
                {loc.name}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Isolated stacking context keeps Leaflet z-indexes below fixed Navbar & Tour Guide */}
          <div className="relative isolate z-0 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-lg lg:col-span-7">
            <div
              ref={mapContainerRef}
              className="h-[380px] w-full sm:h-[460px]"
              aria-label="Bản đồ tương tác nước Ý"
            />
            {tileError && (
              <div className="border-t border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-800">
                Không thể tải đầy đủ lớp nền bản đồ trực tuyến; các ghim tọa độ
                vẫn hoạt động bình thường.
              </div>
            )}
          </div>

          {/* Selected Location Detail Card */}
          <div className="flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-lg lg:col-span-5">
            <div className="relative h-56 overflow-hidden">
              <img
                src={selectedLocation.image}
                alt={selectedLocation.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute right-5 bottom-4 left-5 text-white">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#C9A84C] px-2.5 py-0.5 text-[11px] font-bold text-[#1A1A1A]">
                  <MapPin className="h-3 w-3" />
                  {selectedLocation.region}
                </span>
                <h3 className="font-display mt-1.5 text-2xl font-bold">
                  {selectedLocation.name}
                </h3>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-sm font-semibold text-[#008C45]">
                  {selectedLocation.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  {selectedLocation.summary}
                </p>
                <p className="mt-4 text-xs font-medium text-stone-500">
                  Tọa độ: {selectedLocation.lat.toFixed(4)}° N,{' '}
                  {selectedLocation.lng.toFixed(4)}° E
                </p>
                <div className="mt-1.5">
                  <ImageCredit imagePath={selectedLocation.image} />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onNavigateToChapter(selectedLocation.targetSection)
                  }
                  className="flex-1 cursor-pointer rounded-xl bg-[#1A1A1A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800"
                >
                  Khám phá chi tiết
                </button>
                {selectedLocation.tourStopId && (
                  <button
                    type="button"
                    onClick={() => onNarrateStop(selectedLocation.tourStopId!)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#008C45] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#007439]"
                  >
                    <Headphones className="h-3.5 w-3.5" />
                    Thuyết minh điểm này
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
