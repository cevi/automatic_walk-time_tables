import type { MockInstance } from 'vitest';
import { RouteApiService } from './route-api.service';

function jsonResponse(
  status: number,
  body: unknown,
  headers: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });
}

describe('RouteApiService', () => {
  let api: RouteApiService;
  let fetchSpy: MockInstance<typeof fetch>;

  beforeEach(() => {
    api = new RouteApiService();
    fetchSpy = vi.spyOn(globalThis, 'fetch');
    // don't actually wait between retries
    vi.spyOn(api as any, 'sleep').mockResolvedValue(undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns the body of a successful response', async () => {
    fetchSpy.mockResolvedValue(jsonResponse(200, { status: 'success' }));

    const result = await api.parseRouteFile('1,2;3,4', 'array');

    expect(result).toEqual({ status: 'success' });
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('retries once when the elevation service is unavailable', async () => {
    fetchSpy
      .mockResolvedValueOnce(
        jsonResponse(503, { message: 'nicht verfügbar' }, { 'Retry-After': '5' }),
      )
      .mockResolvedValueOnce(jsonResponse(200, { status: 'success' }));

    const result = await api.parseRouteFile('1,2;3,4', 'array');

    expect(result).toEqual({ status: 'success' });
    expect(fetchSpy).toHaveBeenCalledTimes(2);
    expect((api as any).sleep).toHaveBeenCalledWith(5_000);
  });

  it('throws the backend message once retries are exhausted', async () => {
    fetchSpy.mockImplementation(() =>
      Promise.resolve(jsonResponse(503, { message: 'Höhendaten fehlen' })),
    );

    await expect(api.parseRouteFile('1,2;3,4', 'array')).rejects.toThrow(
      'Höhendaten fehlen',
    );
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it('does not retry server errors that are not temporary', async () => {
    fetchSpy.mockResolvedValue(jsonResponse(500, { message: 'kaputt' }));

    await expect(api.parseRouteFile('1,2;3,4', 'array')).rejects.toThrow(
      'kaputt',
    );
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('retries network errors and then reports them readably', async () => {
    fetchSpy.mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(api.parseRouteFile('1,2;3,4', 'array')).rejects.toThrow(
      /nicht erreichbar/,
    );
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });
});
