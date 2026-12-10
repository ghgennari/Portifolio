import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, HostListener, inject, signal, viewChild } from '@angular/core';
import { Icon } from './components/icon';
import { ProjectCarousel } from './components/project-carousel';
import { EXPERIENCE, SKILL_GROUPS, Project } from './data/portfolio';
@Component({selector:'app-root',imports:[Icon,ProjectCarousel],templateUrl:'./app.html',styleUrl:'./app.scss',changeDetection:ChangeDetectionStrategy.OnPush})
export class App {
 readonly experience=EXPERIENCE;
 readonly skills=SKILL_GROUPS;
 readonly menuOpen=signal(false);
 readonly dark=signal(false);
 readonly activeSection=signal('inicio');
 readonly selectedProject=signal<Project|null>(null);
 readonly copyMessage=signal('');
 readonly year=new Date().getFullYear();
 readonly email='ghgennari@gmail.com';
 private readonly destroyRef=inject(DestroyRef);
 readonly projectDialog=viewChild.required<ElementRef<HTMLDialogElement>>('projectDialog');
 private previousFocus:HTMLElement|null=null;
 constructor(){
  afterNextRender(()=>{
   try{this.setTheme(localStorage.getItem('gg-portfolio-theme')==='dark');}catch{/* Tema funciona sem armazenamento. */}
   if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting)this.activeSection.set(entry.target.id);});},{rootMargin:'-15% 0px -55% 0px',threshold:0});
    document.querySelectorAll('main section[id]').forEach(section=>observer.observe(section));
    this.destroyRef.onDestroy(()=>observer.disconnect());
   }
  });
  this.destroyRef.onDestroy(()=>document.body.classList.remove('modal-open'));
 }
 closeMenu():void{this.menuOpen.set(false);}
 @HostListener('document:keydown.escape') onEscape():void{this.closeMenu();}
 toggleTheme():void{this.setTheme(!this.dark());try{localStorage.setItem('gg-portfolio-theme',this.dark()?'dark':'light');}catch{/* Opcional. */}}
 private setTheme(dark:boolean):void{this.dark.set(dark);document.documentElement.dataset['theme']=dark?'dark':'light';document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#151c18':'#f5f6f2');}
 openProject(project:Project):void{
  this.previousFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;
  this.selectedProject.set(project);
  this.projectDialog().nativeElement.showModal();
  this.projectDialog().nativeElement.scrollTop=0;
  document.body.classList.add('modal-open');
 }
 closeProject():void{this.projectDialog().nativeElement.close();}
 onDialogClose():void{this.selectedProject.set(null);document.body.classList.remove('modal-open');this.previousFocus?.focus();}
 onBackdrop(event:MouseEvent):void{const dialog=this.projectDialog().nativeElement;if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)this.closeProject();}
 async copyEmail():Promise<void>{try{await navigator.clipboard.writeText(this.email);this.copyMessage.set('E-mail copiado.');}catch{this.copyMessage.set('Selecione o endereço para copiar: '+this.email);}}
}
