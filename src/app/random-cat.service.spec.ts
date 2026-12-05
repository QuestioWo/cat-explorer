import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { RandomCatService } from './random-cat.service';

describe('RandomCatService', () => {
  let service: RandomCatService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(RandomCatService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
