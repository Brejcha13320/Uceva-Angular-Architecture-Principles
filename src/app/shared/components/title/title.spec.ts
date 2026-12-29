import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Title } from './title';
import { Icon } from '../icon/icon';

describe('Title', () => {
    let fixture: ComponentFixture<Title>;
    let title: HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [Title, Icon],
        }).compileComponents();
        fixture = TestBed.createComponent(Title);
        title = fixture.nativeElement;
    });

    it('deberia crear el componente', () => {
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
    });

    it('deberia renderizar el titulo parametrizado', () => {
        const titleText = 'Titulo de Prueba';
        const iconName = 'person';
        fixture.componentRef.setInput('title', titleText);
        fixture.componentRef.setInput('icon', iconName);
        fixture.detectChanges();
        expect(title.querySelector('h1')?.textContent).toBe(titleText);
    });
});
