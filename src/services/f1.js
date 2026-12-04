const OPENF1 = 'https://api.openf1.org/v1';

async function getJson(url) {
  const response = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`OpenF1 respondeu com status ${response.status}.`);
  return response.json();
}

/**
 * Busca a sessão mais recente e a posição mais nova recebida para cada piloto.
 * A API aberta oferece dados históricos; o fluxo ao vivo da OpenF1 pode exigir
 * uma assinatura. A tela também oferece o Live Timing oficial da F1.
 */
export async function getLatestSession() {
  const sessions = await getJson(`${OPENF1}/sessions?session_key=latest`);
  const session = Array.isArray(sessions) ? sessions[0] : null;
  if (!session) {
    return { session: null, positions: [], live: false, liveDataAvailable: false, updatedAt: new Date().toISOString() };
  }

  const [positionResult, driverResult] = await Promise.allSettled([
    getJson(`${OPENF1}/position?session_key=${encodeURIComponent(session.session_key)}`),
    getJson(`${OPENF1}/drivers?session_key=${encodeURIComponent(session.session_key)}`),
  ]);
  const positions = positionResult.status === 'fulfilled' && Array.isArray(positionResult.value) ? positionResult.value : [];
  const drivers = driverResult.status === 'fulfilled' && Array.isArray(driverResult.value) ? driverResult.value : [];
  const now = Date.now();
  const start = session.date_start ? new Date(session.date_start).getTime() : 0;
  const end = session.date_end ? new Date(session.date_end).getTime() : 0;
  const live = start > 0 && end > 0 && now >= start && now <= end;

  const latestByDriver = new Map();
  positions.forEach((entry) => {
    const previous = latestByDriver.get(entry.driver_number);
    if (!previous || new Date(entry.date).getTime() > new Date(previous.date).getTime()) {
      latestByDriver.set(entry.driver_number, entry);
    }
  });
  const driverByNumber = new Map(drivers.map((driver) => [driver.driver_number, driver]));
  const orderedPositions = [...latestByDriver.values()]
    .sort((first, second) => Number(first.position) - Number(second.position))
    .map((entry) => ({ ...entry, driver: driverByNumber.get(entry.driver_number) || null }));

  return {
    session,
    live,
    liveDataAvailable: live && orderedPositions.length > 0,
    positions: orderedPositions,
    updatedAt: new Date().toISOString(),
  };
}
