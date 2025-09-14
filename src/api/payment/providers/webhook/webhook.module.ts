import { Module } from '@nestjs/common'

import { PaymentHandler } from '../../payment.handler'
import { YoomoneyModule } from '../yoomoney/yoomoney.module'

import { WebhookController } from './webhook.controller'
import { WebhookService } from './webhook.service'

@Module({
	imports: [YoomoneyModule],
	controllers: [WebhookController],
	providers: [WebhookService, PaymentHandler]
})
export class WebhookModule {}
