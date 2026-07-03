import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import swaggerUi from 'swagger-ui-express'
import YAML from 'yamljs'
import 'dotenv/config'
import routes from './routes/index.js'
import { errorHandler } from './middleware/errorHandler.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean)

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true)
      } else {
        callback(null, false)
      }
    },
  })
)
app.use(express.json())

const openapiPath = path.resolve(__dirname, '../docs/openapi.yaml')
const openapiDocument = YAML.load(openapiPath)

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openapiDocument))
app.get('/api/docs/openapi.yaml', (req, res) => {
  res.sendFile(openapiPath)
})

app.use('/api', routes)
app.use(errorHandler)

export default app
