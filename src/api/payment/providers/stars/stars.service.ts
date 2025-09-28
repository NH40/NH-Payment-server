import { Injectable } from '@nestjs/common'
import type { Plan, Transaction } from '@prisma/client'
import { BotService } from 'src/bot/bot.service'

@Injectable()
export class StarsService {
	public constructor(private readonly botService: BotService) {}

	public async create(plan: Plan, transaction: Transaction) {
		const payload = Buffer.from(
			JSON.stringify({
				t: transaction.id,
				p: plan.id
			})
		).toString('base64url')

		const url = await this.botService.createInvoice(payload, transaction.amount)

		return { url }
	}
}
