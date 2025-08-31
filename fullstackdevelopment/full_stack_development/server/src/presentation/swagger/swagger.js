// Ρύθμιση Swagger (OpenAPI) για τεκμηρίωση REST API
import swaggerJSDoc from 'swagger-jsdoc'
import swaggerUi from 'swagger-ui-express'

const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'TaskApp API',
      version: '1.0.0',
      description: 'REST API για διαχείριση έργων και εργασιών με Authentication/Authorization.'
    },
    servers: [{ url: 'http://localhost:4000' }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [{ bearerAuth: [] }]
  },
  apis: ['src/presentation/routes/**/*.js', 'src/presentation/routes/*.js']
}

export const swaggerSpec = swaggerJSDoc(options)
export { swaggerUi }
