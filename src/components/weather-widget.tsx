"use client";

import { useEffect, useState } from "react";
import { loadWeather, type Weather } from "@/lib/weather";
import { IconCloud } from "./icons";

function useWeather() {
  const [weather, setWeather] = useState<Weather | null>(null);
  useEffect(() => {
    let active = true;
    loadWeather().then((data) => {
      if (active) setWeather(data);
    });
    return () => {
      active = false;
    };
  }, []);
  return weather;
}

export function WeatherChip() {
  const weather = useWeather();
  if (!weather) return null;
  return (
    <>
      <span aria-hidden>|</span>
      <span>{weather.temp}°C</span>
    </>
  );
}

export function WeatherWidget() {
  const weather = useWeather();

  return (
    <aside className="border-ink border p-4">
      <h2 className="font-[family-name:var(--font-sans)] text-[11px] tracking-[0.28em] uppercase">
        Clima · Bogotá
      </h2>
      <div className="mt-3 flex items-center gap-3">
        <IconCloud className="h-10 w-10" />
        <p className="font-[family-name:var(--font-display)] text-4xl">
          {weather ? `${weather.temp}°` : "—"}
        </p>
      </div>
      <p className="text-muted mt-2 font-[family-name:var(--font-sans)] text-[11px] tracking-[0.12em] uppercase">
        Humedad {weather?.humidity ?? "—"}% · Viento {weather?.wind ?? "—"} km/h
      </p>
    </aside>
  );
}
