import { ChangeDetectionStrategy, Component, computed, output, signal } from '@angular/core';
import { PROJECTS, Project, Category } from '../data/portfolio';
import { Icon } from './icon';
import { ProjectArt } from './project-art';
@Component({
 selector:'app-project-carousel',imports:[Icon,ProjectArt],changeDetection:ChangeDetectionStrategy.OnPush,
 template:`
 <div class="project-tabs" role="group" aria-label="Escolher área do projeto">
 @for (tab of tabs; track tab.id) { <button type="button" class="btn" [class.active]="category() === tab.id" [attr.aria-pressed]="category() === tab.id" (click)="selectCategory(tab.id)">{{tab.label}}</button> }
 </div>
 <div class="carousel project-carousel" role="region" aria-roledescription="carrossel" aria-label="Projetos de Gustavo Gennari" (keydown)="onKey($event)" (touchstart)="startTouch($event)" (touchend)="endTouch($event)">
  <div class="carousel-window"><div class="carousel-inner project-track" [style.transform]="'translateX(-' + index() * 100 + '%)'">
  @for (project of projects; track project.id; let i = $index) {
   <article class="carousel-item project-slide" [class.active]="i === index()" [attr.aria-hidden]="i !== index()" [attr.inert]="i === index() ? null : ''" aria-roledescription="slide" [attr.aria-label]="(i + 1) + ' de ' + projects.length + ': ' + project.title">
    <div class="row g-0 align-items-stretch"><div class="col-lg-6 project-preview"><app-project-art [project]="project.id"/></div><div class="col-lg-6 project-story"><span class="project-eyebrow">{{project.eyebrow}}</span><h3>{{project.title}}</h3><p class="project-subtitle">{{project.subtitle}}</p><p class="project-description">{{project.description}}</p><div class="tech-tags">@for (tag of project.tags; track tag) {<span class="badge">{{tag}}</span>}</div><button class="btn btn-dark project-details" type="button" (click)="details.emit(project)">Por dentro do projeto <app-icon name="layers"/></button></div></div>
   </article>
  }
  </div></div>
  <div class="carousel-bottom"><div class="slide-count" aria-live="polite" aria-atomic="true"><span>{{index() + 1}}</span> / {{projects.length}} <span class="count-label">{{current().eyebrow}}</span></div><div class="carousel-controls"><button type="button" class="btn carousel-button" aria-label="Projeto anterior" (click)="previous()"><app-icon name="chevron-left"/></button><div class="slide-indicators" role="group" aria-label="Selecionar projeto">@for (project of projects; track project.id; let i = $index) {<button type="button" [class.active]="i === index()" [attr.aria-label]="'Ver ' + project.title" [attr.aria-pressed]="i === index()" (click)="select(i)"></button>}</div><button type="button" class="btn carousel-button" aria-label="Próximo projeto" (click)="next()"><app-icon name="chevron-right"/></button></div></div>
 </div>
 `,
 styles:`
 :host{display:block}.project-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:28px}.project-tabs .btn{font-size:14px;color:var(--muted);padding:10px 18px;border-radius:30px;border:1px solid transparent;min-height:44px}.project-tabs .btn.active{background:var(--ink);color:var(--paper);border-color:var(--ink)}.project-tabs .btn:hover:not(.active){background:var(--soft)}.project-carousel{background:var(--card);border:1px solid var(--line);border-radius:24px;overflow:hidden;box-shadow:0 16px 50px #182a1810}.carousel-window{overflow:hidden}.project-track{display:flex;width:100%;overflow:visible;transition:transform .6s cubic-bezier(.25,.75,.25,1)}.project-track:after{display:none}.project-slide{float:none;display:block!important;width:100%;min-width:100%;margin:0!important;transform:none!important;transition:none!important;position:relative}.project-slide>.row{min-height:440px}.project-preview{padding:28px;background:var(--soft);display:flex;align-items:stretch}.project-preview app-project-art{width:100%;height:100%}.project-story{padding:49px 45px;display:flex;flex-direction:column;align-items:flex-start}.project-eyebrow{font-size:12px;letter-spacing:1.5px;font-weight:600;color:var(--green);margin-bottom:19px}.project-story h3{font-size:clamp(28px,3vw,42px);letter-spacing:-1.5px;font-weight:600;margin-bottom:14px;color:var(--ink)}.project-subtitle{font-size:18px;line-height:1.6;color:var(--ink);max-width:380px;margin-bottom:16px}.project-description{font-size:16px;line-height:1.8;color:var(--muted);margin-bottom:22px;max-width:420px}.tech-tags{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:25px}.tech-tags .badge{font-size:12px;line-height:1.5;font-weight:500;color:var(--muted);border:1px solid var(--line);border-radius:5px;padding:6px 9px}.project-details{margin-top:auto;display:flex;gap:17px;align-items:center;font-size:14px;padding:12px 19px;border-radius:8px;min-height:47px}.carousel-bottom{display:flex;justify-content:space-between;align-items:center;padding:21px 29px;border-top:1px solid var(--line);gap:15px}.slide-count{font-family:monospace;font-size:14px;color:var(--muted)}.slide-count>span:first-child{color:var(--ink);font-weight:700}.slide-count .count-label{font-family:inherit;font-size:10px;letter-spacing:1px;margin-left:18px;color:var(--muted)}.carousel-controls{display:flex;gap:17px;align-items:center}.carousel-button{height:43px;width:43px;border:1px solid var(--line);border-radius:50%;display:grid;place-items:center;padding:10px;color:var(--ink)}.carousel-button:hover{background:var(--lime);border-color:var(--lime);color:#202a18}.slide-indicators{display:flex;gap:3px}.slide-indicators button{height:44px;width:24px;display:grid;place-items:center;padding:0;background:none;border:0}.slide-indicators button:after{content:'';height:6px;width:6px;border-radius:4px;background:var(--line);transition:width .3s,background .3s}.slide-indicators button.active:after{width:20px;background:var(--green)}@media(max-width:991px){.project-preview{padding:24px}.project-story{padding:32px}.project-story h3{font-size:34px}.project-description{max-width:none}.project-story .project-details{margin-top:5px}.project-preview app-project-art{max-width:650px;margin:auto}.project-slide>.row{min-height:0}.project-story{min-height:370px}}@media(max-width:575px){.project-tabs{gap:2px}.project-tabs .btn{padding:9px 12px;font-size:13px}.project-carousel{border-radius:18px}.project-preview{padding:13px}.project-story{padding:26px 24px;min-height:440px}.project-story h3{font-size:30px}.project-subtitle{font-size:17px}.carousel-bottom{padding:15px 18px}.slide-count .count-label{display:none}.carousel-controls{gap:8px}.carousel-button{width:40px;height:40px}.slide-indicators button{width:20px}.tech-tags .badge{font-size:12px}}@media(prefers-reduced-motion:reduce){.project-track,.slide-indicators button:after{transition:none}}
 `
})
export class ProjectCarousel {
 readonly projects = PROJECTS;
 readonly tabs = [{id:'personal' as Category,label:'Laboratório pessoal'},{id:'automation' as Category,label:'Automação'},{id:'development' as Category,label:'Desenvolvimento'}];
 readonly index=signal(0);
 readonly current=computed(()=>this.projects[this.index()]);
 readonly category=computed(()=>this.current().category);
 readonly details=output<Project>();
 private touchX:number|null=null;
 select(index:number):void { if(index>=0 && index<this.projects.length) this.index.set(index); }
 selectCategory(category:Category):void { const index=this.projects.findIndex(project=>project.category===category);if(index>=0)this.select(index); }
 next():void { this.select((this.index()+1)%this.projects.length); }
 previous():void { this.select((this.index()+this.projects.length-1)%this.projects.length); }
 onKey(event:KeyboardEvent):void { if(event.key==='ArrowRight'){event.preventDefault();this.next();}else if(event.key==='ArrowLeft'){event.preventDefault();this.previous();} }
 startTouch(event:TouchEvent):void { this.touchX=event.changedTouches[0]?.clientX??null; }
 endTouch(event:TouchEvent):void { const x=event.changedTouches[0]?.clientX;if(this.touchX!==null&&x!==undefined&&Math.abs(x-this.touchX)>55){if(x<this.touchX)this.next();else this.previous();}this.touchX=null; }
}
