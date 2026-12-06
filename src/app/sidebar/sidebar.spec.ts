import { ComponentFixture, TestBed } from '@angular/core/testing';

import { provideRouter } from '@angular/router';
import { Sidebar } from './sidebar';

describe('Sidebar', () => {
  let component: Sidebar;
  let fixture: ComponentFixture<Sidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sidebar],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Sidebar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should collapse when clicking outside but not inside', () => {
    component.toggle();
    expect(component.isCollapsed()).toBe(false);

    fixture.nativeElement.click();
    expect(component.isCollapsed()).toBe(false);

    document.body.click();
    expect(component.isCollapsed()).toBe(true);
  });
});
