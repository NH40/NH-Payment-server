import {
	Injectable,
	Logger,
	OnModuleDestroy,
	OnModuleInit
} from '@nestjs/common'
import { PrismaClient } from '@prisma/client'

@Injectable()
export class PrismaService
	extends PrismaClient
	implements OnModuleInit, OnModuleDestroy
{
	private readonly logger = new Logger(PrismaService.name)

	public async onModuleInit() {
		this.logger.log('🔄 Подключения к базе данных...')

		try {
			await this.$connect()

			this.logger.log('✅ Удачное подключение к базе данных.')
		} catch (error) {
			this.logger.error('❌ Не удачное подключение к базе данных: ', error)
			throw error
		}
	}

	public async onModuleDestroy() {
		this.logger.log('🔻 Закрытие соединения с базой данных...')

		try {
			await this.$disconnect()

			this.logger.log('🟢 Соединение с базой данных успешно закрыто.')
		} catch (error) {
			this.logger.error(
				'⚠️ Произошла ошибка при закрытии соединения с базой данных: ',
				error
			)
			throw error
		}
	}
}
