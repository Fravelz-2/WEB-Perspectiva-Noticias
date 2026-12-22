type Weather = {
  temp: number;
  humidity: number;
  wind: number;
};

async function fetchWeather(): Promise<Weather | null> {
  const res = await fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=4.711&longitude=-74.0721&current=temperature_2m,relative_humidity_2m,wind_speed_10m",
    { signal: AbortSignal.timeout(8000) },
  );
  if (!res.ok) return null;
  const { current } = await res.json();
  if (
    !Number.isFinite(current?.temperature_2m) ||
    !Number.isFinite(current?.relative_humidity_2m) ||
    !Number.isFinite(current?.wind_speed_10m)
  ) {
    return null;
  }
  return {
    temp: Math.round(current.temperature_2m),
    humidity: Math.round(current.relative_humidity_2m),
    wind: Math.round(current.wind_speed_10m),
  };
}

let inFlight: Promise<Weather | null> | undefined;

// The masthead and the sidebar request the same forecast on mount.
export function loadWeather() {
  return (inFlight ??= fetchWeather()
    .catch(() => null)
    .finally(() => {
      inFlight = undefined;
    }));
}

export type { Weather };
