import { Routes } from '@angular/router';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { LoginComponent } from './component/login/login.component';
import { ItemsComponent } from './component/items/items.component';
import { HomeComponent } from './component/home/home.component';
import { CreateItemComponent } from './component/items/create-item/create-item.component';
import { UserComponent } from './component/user/user.component';
import { UserCreateComponent } from './component/user/user-create/user-create.component';
import { EditItemComponent } from './component/items/edit-item/edit-item.component';
import { EditUserComponent } from './component/user/edit-user/edit-user.component';
import { StoreRequisitionComponent } from './component/store-requisition/store-requisition.component';
import { CreateStoreRequisitionComponent } from './component/store-requisition/create-store-requisition/create-store-requisition.component';
import { ViewStoreRequisitionComponent } from './component/store-requisition/view-store-requisition/view-store-requisition.component';
import { GoodsReceiveNoteComponent } from './component/goods-receive-note/goods-receive-note.component';
import { UserProfileComponent } from './component/user-profile/user-profile.component';
import { TravelApprovalPlanComponent } from './component/tms/travel-approval-plan/travel-approval-plan.component';
import { RequestTravelApprovalPlanComponent } from './component/tms/travel-approval-plan/request-travel-approval-plan/request-travel-approval-plan.component';
import { ViewTravelApprovalPlanComponent } from './component/tms/travel-approval-plan/view-travel-approval-plan/view-travel-approval-plan.component';
import { ProgramProcurementAdvanceRequestComponent } from './component/tms/program-procurement-advance-request/program-procurement-advance-request.component';
import { CreateProgramProcurementAdvanceRequestComponent } from './component/tms/program-procurement-advance-request/create-program-procurement-advance-request/create-program-procurement-advance-request.component';
import { ViewProgramProcurementAdvanceRequestComponent } from './component/tms/program-procurement-advance-request/view-program-procurement-advance-request/view-program-procurement-advance-request.component';
import { PasswordResetComponent } from './component/user-profile/password-reset/password-reset.component';
import { CreateProductRequestComponent } from './component/product-request/create-product-request/create-product-request.component';
import { ProductRequestComponent } from './component/product-request/product-request.component';
import { ViewProductRequestComponent } from './component/product-request/view-product-request/view-product-request.component';
import { EventReportComponent } from './component/tms/event-report/event-report.component';
import { CreateEventReportComponent } from './component/tms/event-report/create-event-report/create-event-report.component';
import { ViewEventReportComponent } from './component/tms/event-report/view-event-report/view-event-report.component';
import { LocalTransportFareClaimComponent } from './component/tms/local-transport-fare-claim/local-transport-fare-claim.component';
import { CreateLocalTransportFareClaimComponent } from './component/tms/local-transport-fare-claim/create-local-transport-fare-claim/create-local-transport-fare-claim.component';
import { ViewLocalTransportFareClaimComponent } from './component/tms/local-transport-fare-claim/view-local-transport-fare-claim/view-local-transport-fare-claim.component';
import { TravelExpenseReportComponent } from './component/tms/travel-expense-report/travel-expense-report.component';
import { CreateTravelExpenseReportComponent } from './component/tms/travel-expense-report/create-travel-expense-report/create-travel-expense-report.component';
import { ViewTravelExpenseReportComponent } from './component/tms/travel-expense-report/view-travel-expense-report/view-travel-expense-report.component';
import { ProductOrderComponent } from './component/product-order/product-order.component';
import { CreateProductOrderComponent } from './component/product-order/create-product-order/create-product-order.component';
import { ViewProductOrderComponent } from './component/product-order/view-product-order/view-product-order.component';
import { ChequeGeneratorComponent } from './component/cheque-generator/cheque-generator/cheque-generator.component';
import { ViewGoodsReciveNoteComponent } from './component/goods-receive-note/view-goods-recive-note/view-goods-recive-note.component';
import { AdminProjectComponent } from './component/admin/admin-project/admin-project.component';
import { AdminCategoryComponent } from './component/admin/admin-category/admin-category.component';
import { CreateProjectComponent } from './component/admin/admin-project/create-project/create-project.component';
import { CreateCategoryComponent } from './component/admin/admin-category/create-category/create-category.component';
import { EditCategoryComponent } from './component/admin/admin-category/edit-category/edit-category.component';
import { TicketManagementComponent } from './component/ticket-management/ticket-management.component';
import { ViewTicketsComponent } from './component/ticket-management/view-tickets/view-tickets.component';
import { DocusignComponent } from './component/docusign/docusign.component';
import { SendDocusignComponent } from './component/docusign/send-docusign/send-docusign.component';
import { DiscordComponent } from './component/discord/discord.component';
import { UploadDocusignComponent } from './component/docusign/upload-docusign/upload-docusign.component';
import { DocusignService } from './service/docusign.service';
import { DocusignServiceComponent } from './component/docusign/docusign-service/docusign-service.component';
import { SignDocusignComponent } from './component/docusign/sign-docusign/sign-docusign.component';
import { ViewDocusignComponent } from './component/docusign/view-docusign/view-docusign.component';
import { PaymentAutomationComponent } from './component/payment-automation/payment-automation.component';
import {
  EditProductRequestComponent
} from './component/product-request/edit-product-request/edit-product-request.component';
import { EditEventReportComponent } from './component/tms/event-report/edit-event-report/edit-event-report.component';
import { VendorProfileFormComponent } from './component/tranche-ii/vendor-profile-form/vendor-profile-form.component';
import { CreateVendorProfileComponent } from './component/tranche-ii/vendor-profile-form/create-vendor-profile/create-vendor-profile.component';
import { ViewVendorProfileFormComponent } from './component/tranche-ii/vendor-profile-form/view-vendor-profile-form/view-vendor-profile-form.component';
import { AssetHandoverFormComponent } from './component/tranche-ii/asset-handover-form/asset-handover-form.component';
import { DepreciationSchedulingComponent } from './component/tranche-ii/depreciation-scheduling/depreciation-scheduling.component';
import { CreateDepreciationSchedulingComponent } from './component/tranche-ii/depreciation-scheduling/create-depreciation-scheduling/create-depreciation-scheduling.component';
import { ViewDepreciationSchedulingComponent } from './component/tranche-ii/depreciation-scheduling/view-depreciation-scheduling/view-depreciation-scheduling.component';
import {
  FixedAssetRegisterComponent
} from './component/tranche-ii/fixed-asset-register/fixed-asset-register.component';
import {
  CreateAssetHandoverFormComponent
} from './component/tranche-ii/asset-handover-form/create-asset-handover-form/create-asset-handover-form.component';
import {
  ViewAssetHandoverFormComponent
} from './component/tranche-ii/asset-handover-form/view-asset-handover-form/view-asset-handover-form.component';
import {
  CreateFixedAssetRegisterFormComponent
} from './component/tranche-ii/fixed-asset-register/create-fixed-asset-register-form/create-fixed-asset-register-form.component';
import {
  ViewFixedAssetRegisterFormComponent
} from './component/tranche-ii/fixed-asset-register/view-fixed-asset-register-form/view-fixed-asset-register-form.component';
import {
  EditFixedAssetRegisterFormComponent
} from './component/tranche-ii/fixed-asset-register/edit-fixed-asset-register-form/edit-fixed-asset-register-form.component';
import { EditStoreRequisitionComponent } from './component/store-requisition/edit-store-requisition/edit-store-requisition.component';
import {
  EditVendorProfileFormComponent
} from './component/tranche-ii/vendor-profile-form/edit-vendor-profile-form/edit-vendor-profile-form.component';
import { EditProductOrderComponent } from './component/product-order/edit-product-order/edit-product-order.component';
import {
  EditLocalTransportFareClaimComponent
} from './component/tms/local-transport-fare-claim/edit-local-transport-fare-claim/edit-local-transport-fare-claim.component';
import {
  EditProgramProcurementAdvanceRequestComponent
} from './component/tms/program-procurement-advance-request/edit-program-procurement-advance-request/edit-program-procurement-advance-request.component';
import {
  EditTravelExpenseReportComponent
} from './component/tms/travel-expense-report/edit-travel-expense-report/edit-travel-expense-report.component';
import {
  EditTravelApprovalPlanComponent
} from './component/tms/travel-approval-plan/edit-travel-approval-plan/edit-travel-approval-plan.component';
import { BroadcastManagementComponent } from './component/broadcast-management/broadcast-management.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'home',
    component: HomeComponent,
    children: [
      // misc
      { path: 'dashboard', component: DashboardComponent },
      { path: 'docusign', component: DocusignComponent },
      { path: 'discord', component: DiscordComponent },
      { path: 'docusign/send', component: SendDocusignComponent },
      { path: 'docusign/sign', component: SignDocusignComponent },
      { path: 'docusign/upload', component: DocusignServiceComponent },
      { path: 'docusign/view/:id', component: SignDocusignComponent },
      { path: 'docusign/view/tp/:id', component: SignDocusignComponent },
      { path: 'ticket-management', component: TicketManagementComponent },
      { path: 'ticket-management/view/:id', component: ViewTicketsComponent },
      { path: 'payment-automation', component: PaymentAutomationComponent },
      { path: 'broadcast-management', component: BroadcastManagementComponent },

      // for ADMIN
      { path: 'user', component: UserComponent },
      { path: 'users/create', component: UserCreateComponent },
      { path: 'projects', component: AdminProjectComponent },
      { path: 'projects/create', component: CreateProjectComponent },
      { path: 'categories/create', component: CreateCategoryComponent },
      { path: 'categories/edit/:id', component: EditCategoryComponent },
      { path: 'categories', component: AdminCategoryComponent },

      // for IMS
      { path: 'items', component: ItemsComponent },
      { path: 'profile', component: UserProfileComponent },
      { path: 'items/create', component: CreateItemComponent },
      { path: 'store-requisition', component: StoreRequisitionComponent },
      { path: 'create-store-requisition', component: CreateStoreRequisitionComponent },
      { path: 'store-requisition/:id', component: ViewStoreRequisitionComponent },
      { path: 'edit-store-requisition/:id', component: EditStoreRequisitionComponent },
      { path: 'items/edit/:id', component: EditItemComponent },
      { path: 'users/edit/:id', component: EditUserComponent },
      { path: 'user', component: UserComponent },
      { path: 'users/create', component: UserCreateComponent },
      { path: 'items/edit/:id', component: EditItemComponent },
      { path: 'users/edit/:id', component: EditUserComponent },


      { path: 'pr-form', component: ProductRequestComponent },
      { path: 'pr-form/request', component: CreateProductRequestComponent },
      { path: 'pr-form/view/:id', component: ViewProductRequestComponent },
      { path: 'pr-form/edit/:id', component: EditProductRequestComponent },

      { path: 'po-form', component: ProductOrderComponent },
      { path: 'po-form/request', component: CreateProductOrderComponent },
      { path: 'po-form/view/:id', component: ViewProductOrderComponent },
      { path: 'po-form/edit/:id', component: EditProductOrderComponent },


      { path: 'grn-form', component: GoodsReceiveNoteComponent },
      { path: 'grn-form/view/:id', component: ViewGoodsReciveNoteComponent },


      { path: 'user-profile', component: UserProfileComponent },
      { path: 'password-reset', component: PasswordResetComponent },

      // for TMS
      { path: 'travel-approval-plan', component: TravelApprovalPlanComponent },
      { path: 'travel-approval-plan/request', component: RequestTravelApprovalPlanComponent },
      { path: 'travel-approval-plan/view/:id', component: ViewTravelApprovalPlanComponent },
      { path: 'travel-approval-plan/edit/:id', component: EditTravelApprovalPlanComponent },


      { path: 'program-procurement-advance-request', component: ProgramProcurementAdvanceRequestComponent },
      { path: 'program-procurement-advance-request/create', component: CreateProgramProcurementAdvanceRequestComponent },
      { path: 'program-procurement-advance-request/view/:id', component: ViewProgramProcurementAdvanceRequestComponent },
      { path: 'program-procurement-advance-request/edit/:id', component: EditProgramProcurementAdvanceRequestComponent },


      { path: 'event-report', component: EventReportComponent },
      { path: 'event-report/request', component: CreateEventReportComponent },
      { path: 'event-report/view/:id', component: ViewEventReportComponent },
      { path: 'event-report/edit/:id', component: EditEventReportComponent },

      { path: 'local-transport-fare-claim', component: LocalTransportFareClaimComponent },
      { path: 'local-transport-fare-claim/request', component: CreateLocalTransportFareClaimComponent },
      { path: 'local-transport-fare-claim/view/:id', component: ViewLocalTransportFareClaimComponent },
      { path: 'local-transport-fare-claim/edit/:id', component: EditLocalTransportFareClaimComponent },


      { path: 'travel-expense', component: TravelExpenseReportComponent },
      { path: 'travel-expense/request', component: CreateTravelExpenseReportComponent },
      { path: 'travel-expense/view/:id', component: ViewTravelExpenseReportComponent },
      { path: 'travel-expense/edit/:id', component: EditTravelExpenseReportComponent },

      { path: 'cheque-generator', component: ChequeGeneratorComponent },

      // TRANCHE II
      { path: 'vendor-profile', component: VendorProfileFormComponent },
      { path: 'vendor-profile/create', component: CreateVendorProfileComponent },
      { path: 'vendor-profile/view/:id', component: ViewVendorProfileFormComponent },
      { path: 'vendor-profile/edit/:id', component: EditVendorProfileFormComponent },


      { path: 'asset-handover', component: AssetHandoverFormComponent },
      { path: 'asset-handover/create', component: CreateAssetHandoverFormComponent },
      { path: 'asset-handover/view/:id', component: ViewAssetHandoverFormComponent },

      { path: 'fixed-asset', component: FixedAssetRegisterComponent },
      { path: 'fixed-asset/create', component: CreateFixedAssetRegisterFormComponent },
      { path: 'fixed-asset/view/:id', component: ViewFixedAssetRegisterFormComponent },
      { path: 'fixed-asset/edit/:id', component: EditFixedAssetRegisterFormComponent },

      { path: 'depreciation-scheduling', component: DepreciationSchedulingComponent },
      { path: 'depreciation-scheduling/create', component: CreateDepreciationSchedulingComponent },
      { path: 'depreciation-scheduling/view/:id', component: ViewDepreciationSchedulingComponent },


    ]
  },
];
