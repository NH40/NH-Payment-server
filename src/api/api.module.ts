import { Module } from '@nestjs/common'

import { AuthModule } from './auth/auth.module'
import { PlanModule } from './plan/plan.module'

@Module({
	imports: [AuthModule, PlanModule]
})
export class ApiModule {}
