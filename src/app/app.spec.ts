import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { App } from './app';
import { ProjectCarousel } from './components/project-carousel';
import { PROJECTS } from './data/portfolio';

describe('Portfólio Angular', () => {
 it('apresenta nome, experiência e contato reais', async () => {
  await TestBed.configureTestingModule({imports:[App]}).compileComponents();
  const fixture=TestBed.createComponent(App);fixture.detectChanges();
  const page=fixture.nativeElement as HTMLElement;
  expect(page.querySelector('h1')?.textContent).toContain('Experiência');
  expect(page.textContent).toContain('Unimed Sorocaba');
  expect(page.querySelector('a[href="mailto:ghgennari@gmail.com"]')).not.toBeNull();
  fixture.destroy();
 });
 it('navega entre projetos e mantém o seletor de área sincronizado', async () => {
  await TestBed.configureTestingModule({imports:[ProjectCarousel]}).compileComponents();
  const fixture=TestBed.createComponent(ProjectCarousel);fixture.detectChanges();
  const carousel=fixture.componentInstance;
  expect(carousel.current().id).toBe('lab');
  carousel.next();fixture.detectChanges();expect(carousel.current().id).toBe('powershell');
  carousel.selectCategory('development');fixture.detectChanges();expect(carousel.current().id).toBe('estacionatec');
  carousel.next();fixture.detectChanges();expect(carousel.current().id).toBe('lab');
  carousel.previous();fixture.detectChanges();expect(carousel.current().id).toBe('estacionatec');
  expect((fixture.nativeElement as HTMLElement).querySelectorAll('.project-slide:not([inert])').length).toBe(1);
  fixture.destroy();
 });
 it('abre o projeto escolhido pelo botão e aceita teclado', async () => {
  await TestBed.configureTestingModule({imports:[ProjectCarousel]}).compileComponents();
  const fixture=TestBed.createComponent(ProjectCarousel);fixture.detectChanges();
  let chosen='';fixture.componentInstance.details.subscribe(project=>chosen=project.id);
  (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('.project-slide.active .project-details')!.click();
  expect(chosen).toBe(PROJECTS[0].id);
  const event=new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true});
  (fixture.nativeElement as HTMLElement).querySelector('.project-carousel')!.dispatchEvent(event);fixture.detectChanges();
  expect(fixture.componentInstance.current().id).toBe('powershell');
  expect(event.defaultPrevented).toBe(true);fixture.destroy();
 });
});
