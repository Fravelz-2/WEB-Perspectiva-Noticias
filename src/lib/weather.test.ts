import { afterEach, expect, it, vi } from "vitest";
import { loadWeather } from "./weather";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("comparte una sola consulta de clima entre la cabecera y la portada", async () => {
  const request = vi.fn().mockResolvedValueOnce(
    Response.json({
      current: {
        temperature_2m: 14.6,
        relative_humidity_2m: 75,
        wind_speed_10m: 5.2,
      },
    }),
  );
  vi.stubGlobal("fetch", request);
  const [chip, widget] = await Promise.all([loadWeather(), loadWeather()]);
  expect(request).toHaveBeenCalledTimes(1);
  expect(chip).toEqual({ temp: 15, humidity: 75, wind: 5 });
  expect(widget).toEqual(chip);
});

it("acota la espera y no inventa cifras ante fallos o datos incompletos", async () => {
  const timeout = vi.spyOn(AbortSignal, "timeout");
  const request = vi
    .fn()
    .mockRejectedValueOnce(new DOMException("Sin red", "TimeoutError"))
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(Response.json({ current: { temperature_2m: 10 } }));
  vi.stubGlobal("fetch", request);
  expect(await loadWeather()).toBeNull();
  expect(timeout).toHaveBeenCalledWith(8000);
  expect(request.mock.calls[0][1].signal).toBe(timeout.mock.results[0].value);
  expect(await loadWeather()).toBeNull();
  expect(await loadWeather()).toBeNull();
  expect(request).toHaveBeenCalledTimes(3);
});
