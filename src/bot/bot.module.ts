import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { TelegrafModule } from 'nestjs-telegraf'
import { PaymentHandler } from 'src/api/payment/payment.handler'
import { getTelegrafConfig } from 'src/config'

import { BotService } from './bot.service'
import { StartCommand } from './commands/start.command'
import { PaymentUpdate } from './updates/payment.update'

@Module({
	imports: [
		TelegrafModule.forRootAsync({
			imports: [ConfigModule],
			useFactory: getTelegrafConfig,
			inject: [ConfigService]
		})
	],
	providers: [BotService, StartCommand, PaymentHandler, PaymentUpdate],
	exports: [BotService]
})
export class BotModule {}
