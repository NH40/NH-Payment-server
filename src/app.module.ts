import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

import { ApiModule } from './api/api.module'
import { BotModule } from './bot/bot.module'
import { InfraModule } from './infra/infra.module'
import { LibsModule } from './libs/libs.module'

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true
		}),
		InfraModule,
		ApiModule,
		LibsModule,
		BotModule
	],
	controllers: [],
	providers: []
})
export class AppModule {}
