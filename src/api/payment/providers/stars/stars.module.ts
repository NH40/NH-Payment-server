import { Module } from '@nestjs/common'
import { BotModule } from 'src/bot/bot.module'

import { StarsService } from './stars.service'

@Module({
	imports: [BotModule],
	providers: [StarsService],
	exports: [StarsService]
})
export class StarsModule {}
