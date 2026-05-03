'use client'

import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import { MAP_INITIAL_CENTER, MAP_INITIAL_ZOOM } from '../_lib/constants'
import type { Therapist } from '../types'

export type TherapistMapInnerProps = {
  therapists: Therapist[]
  favIds: string[]
}

export default function TherapistMapInner({
  therapists,
  favIds,
}: TherapistMapInnerProps) {
  function buildIcon(t: Therapist, isFavorite: boolean): L.DivIcon {
    const ringColor = isFavorite ? '#f59e0b' : '#ffffff'
    const html = `
      <div style="
        width:40px;height:40px;border-radius:50%;
        background:#ffffff;border:3px solid ${ringColor};
        box-shadow:0 2px 8px rgba(0,0,0,0.25);
        background-image:url('${t.photoUrl}');
        background-size:cover;background-position:center;
      "></div>`
    return L.divIcon({
      html,
      className: '',
      iconSize: [40, 40],
      iconAnchor: [20, 20],
    })
  }

  return (
    <div className="relative isolate z-0 h-[60vh] min-h-[420px] w-full overflow-hidden rounded-2xl border border-slate-200 md:h-[600px]">
      <MapContainer
        center={MAP_INITIAL_CENTER}
        zoom={MAP_INITIAL_ZOOM}
        scrollWheelZoom
        className="h-full w-full"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="© OpenStreetMap contributors"
        />
        {therapists.map((t) => (
          <Marker
            key={t.id}
            position={[t.latitude, t.longitude]}
            icon={buildIcon(t, favIds.includes(t.id))}
          >
            <Popup maxWidth={250}>
              <div className="flex min-w-[200px] flex-col gap-1">
                <strong className="text-sm text-slate-900">{t.fullName}</strong>
                <span className="text-xs text-slate-600">{t.specialty}</span>
                <span className="text-xs text-slate-600">
                  {t.city} · {t.modality}
                </span>
                <span className="text-xs font-semibold text-slate-800">
                  {t.sessionPrice} €/sesión
                </span>
                <a
                  href={`tel:${t.phone}`}
                  className="text-xs font-medium text-blue-600 hover:underline"
                >
                  {t.phone}
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
