import { Logger, ValidationPipe } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'
import type { NestExpressApplication } from '@nestjs/platform-express'
import { SwaggerModule } from '@nestjs/swagger'
import * as cookieParser from 'cookie-parser'

import { AppModule } from './app.module'
import { getCorsConfig, getSwaggerConfig } from './config'

async function bootstrap() {
	const app = await NestFactory.create<NestExpressApplication>(AppModule, {
		rawBody: true
	})

	const config = app.get(ConfigService)
	const logger = new Logger(AppModule.name)

	app.set('trust proxy', true)

	app.use(cookieParser(config.getOrThrow<string>('COOKIES_SECRET')))

	app.useGlobalPipes(new ValidationPipe())

	app.enableCors(getCorsConfig(config))

	const swaggerConfig = getSwaggerConfig()
	const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig)

	SwaggerModule.setup('/docs', app, swaggerDocument, {
		jsonDocumentUrl: 'openapi.json'
	})

	const port = config.getOrThrow<number>('APPLICATION_PORT')
	const host = config.getOrThrow<string>('APPLICATION_URL')

	try {
		await app.listen(port ?? 3000)

		logger.log(`Сервер работает на: ${host}`)
	} catch (error) {
		logger.error(`Не удалось запустить сервер: ${error.message}`, error)
		process.exit(1)
	}
}
bootstrap()
