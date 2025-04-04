import { TestBed } from '@angular/core/testing';

import { StoreRequisitionService } from './store-requisition.service';

describe('StoreRequisitionService', () => {
  let service: StoreRequisitionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StoreRequisitionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
