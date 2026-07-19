import { useCallback, useEffect, useState } from 'react'

type HealthState =
  | { kind: 'loading' }
  | { kind: 'success'; status: string }
  | { kind: 'error'; message: string }

async function fetchHealth(): Promise<string> {
  const response = await fetch('/api/v1/health')

  if (!response.ok) {
    throw new Error(`A API respondeu com status ${response.status}.`)
  }

  const result: unknown = await response.json()

  if (
    typeof result !== 'object' ||
    result === null ||
    !('status' in result) ||
    typeof result.status !== 'string'
  ) {
    throw new Error('A API respondeu em um formato inesperado.')
  }

  return result.status
}

export function App() {
  const [health, setHealth] = useState<HealthState>({ kind: 'loading' })

  const checkHealth = useCallback(async () => {
    setHealth({ kind: 'loading' })

    try {
      const status = await fetchHealth()
      setHealth({ kind: 'success', status })
    } catch (error) {
      setHealth({
        kind: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'Não foi possível consultar a API.',
      })
    }
  }, [])

  useEffect(() => {
    void checkHealth()
  }, [checkHealth])

  return (
    <main>
      <section aria-labelledby="page-title">
        <p className="eyebrow">Brainiac</p>
        <h1 id="page-title">Fundação executável</h1>
        <p>Aplicação web conectada à API do Cloudflare Worker.</p>

        <div className={`health health--${health.kind}`} aria-live="polite">
          {health.kind === 'loading' && <p>Consultando a API…</p>}

          {health.kind === 'success' && (
            <p>
              Health check: <strong>{health.status}</strong>
            </p>
          )}

          {health.kind === 'error' && (
            <>
              <p>{health.message}</p>
              <button type="button" onClick={() => void checkHealth()}>
                Tentar novamente
              </button>
            </>
          )}
        </div>
      </section>
    </main>
  )
}
