import { Logger } from '@nestjs/common'
import { TransactionStatus } from '@prisma/client'
import { Ctx, On, Update } from 'nestjs-telegraf'
import { PaymentWebhookResult } from 'src/api/payment/interfaces'
import { PaymentHandler } from 'src/api/payment/payment.handler'
import { Context, Markup } from 'telegraf'

@Update()
export class PaymentUpdate {
	private readonly logger = new Logger(PaymentUpdate.name)

	public constructor(private readonly paymentHandler: PaymentHandler) {}

	@On('pre_checkout_query')
	public async onPreCheckout(@Ctx() ctx: Context) {
		await ctx.answerPreCheckoutQuery(true)
	}

	@On('successful_payment')
	public async onSuccessfulPayment(@Ctx() ctx: Context) {
		const payment = ctx.update['message']['successful_payment']

		const payload = JSON.parse(
			Buffer.from(payment.invoice_payload, 'base64').toString('utf-8')
		)

		const result: PaymentWebhookResult = {
			transactionId: payload.t,
			planId: payload.p,
			paymentId: payment.telegram_payment_charge_id,
			status: TransactionStatus.SUCCEEDED,
			raw: payment
		}

		try {
			await this.paymentHandler.processResult(result)

			await ctx.sendMessage(
				`
🎉 <b>Поздравляем! Ваша оплата успешно завершена!</b>

Спасибо, что выбрали нас. Теперь у вас есть полный доступ ко всем возможностям нашего сервиса. Мы уверены, что это сделает ваш опыт ещё приятнее и эффективнее.

💎 Используйте новые функции, исследуйте возможности и наслаждайтесь всем, что мы приготовили для вас.

✨ Спасибо, что остаетесь с нами! Мы ценим каждого пользователя.
`,
				{
					parse_mode: 'HTML',
					...Markup.inlineKeyboard([
						Markup.button.url(
							'Вернуться на сайт',
							`https://teaplus.ru/payment/${result.transactionId}/success`
						)
					])
				}
			)
		} catch (error) {
			this.logger.error(`Failed to process payment ${payload.t}: `, error)

			await ctx.sendMessage(
				'Не удалось обработать вашу транзакцию. Пожалуйста, свяжитесь с поддержкой.'
			)
		}
	}
}
