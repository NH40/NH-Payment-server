import { Injectable } from '@nestjs/common'
import { InjectBot } from 'nestjs-telegraf'
import { Telegraf } from 'telegraf'

@Injectable()
export class BotService {
	public constructor(@InjectBot() private readonly bot: Telegraf) {}

	public async createInvoice(payload: string, amount: number) {
		const invoice = await this.bot.telegram.createInvoiceLink({
			title: 'Подписка NH Payment',
			description: 'Оплата подписки',
			payload,
			provider_token: '',
			currency: 'XTR',
			prices: [
				{
					label: 'Подписка NH Payment',
					amount
				}
			]
		})

		return invoice
	}
}
