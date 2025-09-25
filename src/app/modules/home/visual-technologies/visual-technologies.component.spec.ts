import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisualTechnologiesComponent } from './visual-technologies.component';

describe('VisualTechnologiesComponent', () => {
  let component: VisualTechnologiesComponent;
  let fixture: ComponentFixture<VisualTechnologiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisualTechnologiesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VisualTechnologiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
