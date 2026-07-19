import { Hono } from 'hono'

const app = new Hono()

app.get('/api/v1/health', (context) => {
  return context.json({ status: 'ok' })
})

export default app
