import { Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'

import { AppModule } from './app.module'
import { getCorsConfig } from './config'

async function bootstrap() {
	const app = await NestFactory.create(AppModule)

	const config = app.get(ConfigService)
	const logger = new Logger(AppModule.name)

	app.enableCors(getCorsConfig(config))

	const port = config.getOrThrow<number>('APPLICATION_PORT')
	const host = config.getOrThrow<number>('APPLICATION_URL')

	try {
		await app.listen(port ?? 3000)

		logger.log(`Сервер запущен на хосте: ${host}`)
	} catch (error) {
		logger.error(`Ошибка в запуске сервера: ${error.message}`, error)
		process.exit(1)
	}
}

bootstrap()
