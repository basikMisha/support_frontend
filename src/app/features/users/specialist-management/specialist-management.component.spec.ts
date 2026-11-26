import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecialistManagementComponent } from './specialist-management.component';

describe('SpecialistManagementComponent', () => {
  let component: SpecialistManagementComponent;
  let fixture: ComponentFixture<SpecialistManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpecialistManagementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpecialistManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
