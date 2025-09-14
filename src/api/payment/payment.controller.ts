import { Controller } from '@nestjs/common'

import { PaymentService } from './payment.service'

@Controller('payment')
export class PaymentController {
	public constructor(private readonly paymentService: PaymentService) {}
}
