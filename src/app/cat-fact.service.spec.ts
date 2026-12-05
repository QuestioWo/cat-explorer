import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { CatFactService } from './cat-fact.service';

describe('CatFactService', () => {
  let service: CatFactService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(CatFactService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
