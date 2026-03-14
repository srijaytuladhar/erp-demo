import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { ProjectsComponent } from '../../../common/projects/projects.component';
import { HttpClientModule } from '@angular/common/http';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import { UtilService } from '../../../../service/util.service';
import { UserProfileService } from '../../../../service/user-profile.service';
import { ProjectService } from '../../../../service/project.service';
import { ActivatedRoute, Router } from '@angular/router';
import { UsersService } from '../../../../service/users.service';
import { MatCheckbox } from '@angular/material/checkbox';
import { ItemsService } from '../../../../service/items.service';

@Component({
    selector: 'app-edit-fixed-asset-register-form',
    imports: [
        CommonModule,
        FormsModule,
        HttpClientModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatButtonModule,
        MatDatepickerModule,
        ProjectsComponent,
        MatCheckbox,
    ],
    providers: [
        provideNativeDateAdapter(),
        UtilService,
        UserProfileService,
        ProjectService,
        UsersService,
        ItemsService,
    ],
    templateUrl: './edit-fixed-asset-register-form.component.html',
    styleUrl: './edit-fixed-asset-register-form.component.css'
})
export class EditFixedAssetRegisterFormComponent implements OnInit {
    fixedAssetForm: FormGroup;
    fixedAssetId!: number;
    vendorList: any[] = [];
    itemList: any[] = [];

    categories: any[] = [
        { id: 1, value: 'Office Supplies' },
        { id: 2, value: 'IT' },
        { id: 3, value: 'Capital Inventory' },
        { id: 4, value: 'Furniture' },
        { id: 5, value: 'Office and Other Inventory' }
    ];

    location: any[] = [];
    officeLocation: any[] = [];

    acquisition: any[] = [
        { id: 1, value: 'HQ Purchase' },
        { id: 2, value: 'Possible US Purchase' }
    ];

    condition: any[] = [
        { id: 1, value: 'Working' },
        { id: 2, value: 'Not Working' },
        { id: 3, value: 'Need Repairment' },
        { id: 4, value: 'Disposed' },
        { id: 5, value: 'Need Replacement' }
    ];

    constructor(
        private fb: FormBuilder,
        private router: Router,
        private route: ActivatedRoute,
        private util: UtilService,
        private service: UserProfileService,
        private userServices: UsersService,
        private itemService: ItemsService,
    ) { }

    ngOnInit(): void {
        this.fixedAssetForm = this.fb.group({
            fixedAssetId: ['', Validators.required],
            description: ['', Validators.required],
            serialNumber: ['', Validators.required],
            categories: ['', Validators.required],
            location: ['', Validators.required],
            acquisition: ['', Validators.required],
            purchaseDate: ['', Validators.required],
            purchaseCostInNPR: ['', null],
            purchaseCostInUSD: ['', null],
            vendorName: ['', Validators.required],
            project: ['', Validators.required],
            warranty: ['', null],
            status: ['', null],
            isSpares: [false, null],
            officeLocation: ['', null],
            itemName: ['', Validators.required]
        });

        this.route.paramMap.subscribe(params => {
            const id = params.get('id');
            if (id) {
                this.fixedAssetId = +id;
                this.loadData(this.fixedAssetId);
            }
        });

        this.fetchAllVendor();
        this.userServices.fetchFixedAssetLocationDropdown().subscribe(res => this.location = res);
        this.userServices.fetchDropdown().subscribe(res => this.officeLocation = res);
        this.fetchAllItems();
    }

    loadData(id: number) {
        this.service.fetchFixedAssetRegisterById(id).subscribe(
            data => this.fixedAssetForm.patchValue(data),
            err => this.util.toastr(err.error?.message || 'Error fetching asset details', true)
        );
    }

    fetchAllVendor() {
        this.service.fetchVendorProfile().subscribe(
            res => this.vendorList = res,
            err => this.util.toastr(err.error.message, true)
        );
    }

    fetchAllItems() {
        this.itemService.fetchAllItems().subscribe(
            res => {
                this.itemList = res;
            }
        )
    }

    toggleOfficeLocation(event: any) {
        const officeLocationControl = this.fixedAssetForm.get('officeLocation');
        if (event.checked) {
            officeLocationControl?.setValidators([Validators.required]);
        } else {
            officeLocationControl?.clearValidators();
            officeLocationControl?.setValue('');
        }
        officeLocationControl?.updateValueAndValidity();
    }

    onUpdate(): void {
        if (!this.fixedAssetForm.valid) {
            this.util.toastr('Please fill in required fields', true);
            return;
        }
        this.service.updateFixedAssetRegister(this.fixedAssetId, this.fixedAssetForm.value).subscribe(
            (res: any) => {
                this.util.toastr(res.message || 'Fixed Asset updated successfully', false);
                this.goBack();
            },
            err => this.util.toastr(err.error?.message || 'Update failed', true)
        );
    }

    goBack() {
        this.router.navigate(['/home/fixed-asset']);
    }
}
