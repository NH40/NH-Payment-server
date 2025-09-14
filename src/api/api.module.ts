import { Module } from '@nestjs/common'

import { AuthModule } from './auth/auth.module'
import { PaymentModule } from './payment/payment.module'
import { PlanModule } from './plan/plan.module'

@Module({
	imports: [AuthModule, PlanModule, PaymentModule]
})
export class ApiModule {}
