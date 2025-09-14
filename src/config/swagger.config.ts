import { DocumentBuilder } from '@nestjs/swagger'

export function getSwaggerConfig() {
	return new DocumentBuilder()
		.setTitle('NH payment API')
		.setVersion(process.env.npm_package_version ?? '1.0.0')
		.build()
}
