import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { CatPicService } from './cat-pic.service';

describe('CatPicService', () => {
  let service: CatPicService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(CatPicService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
