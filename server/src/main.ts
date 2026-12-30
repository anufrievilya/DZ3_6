import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module.js'

async function startServer() {
  const app = await NestFactory.create(AppModule)

  // Разрешаем запросы с клиента, если он открыт на другом адресе.
  app.enableCors()

  await app.listen(3000)
  console.log('Сервер запущен: http://localhost:3000')
}

await startServer()
