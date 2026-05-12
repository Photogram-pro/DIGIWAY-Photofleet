import "mapbox-gl/dist/mapbox-gl.css";
import { useParams } from "react-router";
import Map, { NavigationControl, Source, Layer } from "react-map-gl/mapbox";
import { useReplayTiming } from "@/hooks/use-replay-timing";
import { useMemo } from "react";
import type { Feature } from "geojson";
import { svgToImage } from "@/lib/utils";
import { PointerIcon } from "../icons/pointer-icon";
import type { TDrone, TTelemetryOfMission } from "@photofleet/types";

interface DroneMapProps {
  drones: TDrone[];
  telemetry: TTelemetryOfMission;
}

export function DroneMap({ telemetry, drones }: DroneMapProps) {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const { missionId } = useParams();
  if (!missionId || !uuidRegex.test(missionId)) throw new Error("Invalid or missing Mission ID");

  const { replayControlSliderState } = useReplayTiming();
  const [replayControlSliderTargetTime] = replayControlSliderState;

  const { trailLines, headingMarkers } = useMemo(() => {
    if (!telemetry || !replayControlSliderTargetTime)
      return {
        trailLines: { type: "FeatureCollection", features: [] },
        headingMarkers: { type: "FeatureCollection", features: [] },
      };

    const trailFeatures: Feature<GeoJSON.LineString>[] = [];
    const markerFeatures: Feature<GeoJSON.Point>[] = [];

    for (const droneId in telemetry) {
      const telemetryOfDrone = telemetry[droneId]
        .filter(
          (entry: any) => new Date(entry.createdAt).getTime() <= replayControlSliderTargetTime
        )
        .sort(
          (a: any, b: any) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );

      const coords: [number, number][] = [];

      for (const t of telemetryOfDrone) {
        coords.push([t.latitude, t.longitude]);

        markerFeatures.push({
          type: "Feature",
          geometry: {
            type: "Point",
            coordinates: [t.latitude, t.longitude],
          },
          properties: {
            droneId: t.droneId,
            heading: t.heading,
            iconImage: `drone-heading-icon-${t.droneId}`,
          },
        });
      }

      const droneColorMap = Object.fromEntries(
        Object.values(drones).map((d: any) => [d.id, d.color])
      );

      trailFeatures.push({
        type: "Feature",
        geometry: {
          type: "LineString",
          coordinates: coords,
        },
        properties: {
          droneId,
          lineColor: droneColorMap[droneId],
        },
      });
    }

    return {
      trailLines: {
        type: "FeatureCollection",
        features: trailFeatures,
      },
      headingMarkers: {
        type: "FeatureCollection",
        features: markerFeatures,
      },
    };
  }, [telemetry, replayControlSliderTargetTime]);

  return (
    <div className="aspect-video rounded-xl 2xl:flex-1">
      <Map
        mapboxAccessToken={import.meta.env.VITE_MAPBOX_ACCESS_TOKEN}
        initialViewState={{
          longitude: 11.4,
          latitude: 46.6,
          zoom: 7.25,
        }}
        attributionControl={false}
        style={{ width: "100%", height: "100%", borderRadius: "0.75rem" }}
        mapStyle="mapbox://styles/mapbox/satellite-v9"
        onLoad={async (e) => {
          const map = e.target;
          for (const drone of drones) {
            const iconName = `drone-heading-icon-${drone.id}`;
            if (!map.hasImage(iconName)) {
              const imageBitmap = await svgToImage(<PointerIcon fillHexCode={drone.color} />);
              map.addImage(iconName, imageBitmap);
            }
          }
        }}
      >
        <NavigationControl position="top-left" />

        <Source id="drone-trails" type="geojson" data={trailLines as any}>
          <Layer
            id="drone-trails-line"
            type="line"
            paint={{
              "line-color": ["get", "lineColor"],
              "line-width": 3,
              "line-opacity": 0.8,
            }}
          />
        </Source>

        <Source id="drone-headings" type="geojson" data={headingMarkers as any}>
          <Layer
            id="drone-heading-icons"
            type="symbol"
            layout={{
              "icon-image": ["get", "iconImage"],
              "icon-size": 0.8,
              "icon-allow-overlap": true,
              "icon-rotate": ["get", "heading"],
              "icon-rotation-alignment": "map",
            }}
          />
        </Source>
      </Map>
    </div>
  );
}
