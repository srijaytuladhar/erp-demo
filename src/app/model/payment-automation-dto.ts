export class PaymentAutomationDto {
    id?: number;
    feature?: string;
    erpType?: string;
    submittedBy?: string;
    submittedById?: number;
    status?: string;
    daysRemaining?: number;
    paymentCollected?: boolean;
}
