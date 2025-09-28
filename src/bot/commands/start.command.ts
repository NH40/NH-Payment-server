import { Ctx, Start, Update } from 'nestjs-telegraf'
import { type Context, Markup } from 'telegraf'

@Update()
export class StartCommand {
	@Start()
	public async handle(@Ctx() ctx: Context) {
		await ctx.sendMessage('Добро пожаловать в NH Payment!', {
			...Markup.inlineKeyboard([
				Markup.button.url('Перейти на сайт', 'https://github.com/NH40')
			])
		})
	}
}
