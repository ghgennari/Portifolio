import { ChangeDetectionStrategy, Component, input } from '@angular/core';
export type IconName = 'server' | 'terminal' | 'network' | 'code' | 'shield' | 'pin' | 'mail' | 'download' | 'linkedin' | 'chevron-left' | 'chevron-right' | 'check' | 'copy' | 'sun' | 'moon' | 'menu' | 'close' | 'graduation' | 'layers' | 'monitor' | 'database' | 'globe' | 'spark';
const paths: Record<IconName, string> = {
  server:'M4 3h16v7H4zM4 14h16v7H4zM7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6',
  terminal:'M4 4h16v16H4zM7 8l4 4-4 4m6 0h4',
  network:'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',
  code:'m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18',
  shield:'m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM8 12l3 3 5-6',
  pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  mail:'M3 5h18v14H3zM3 5l9 8 9-8',
  download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  linkedin:'M4 9v12M4 4v.01M10 21V9m0 5a5 5 0 0 1 10 0v7',
  'chevron-left':'m15 5-7 7 7 7','chevron-right':'m9 5 7 7-7 7',
  check:'m5 12 4 4L19 6', copy:'M9 9h12v12H9zM15 9V3H3v12h6',
  sun:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  moon:'M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11',menu:'M4 6h16M4 12h16M4 18h16',close:'m6 6 12 12M6 18 18 6',
  graduation:'m2 9 10-6 10 6-10 6zM6 12v6c4 3 8 3 12 0v-6M22 9v7',
  layers:'m12 3 10 6-10 6L2 9zM2 14l10 6 10-6M2 19l10 6 10-6',
  monitor:'M3 3h18v14H3zM8 21h8m-4-4v4',database:'M20 5c0 2-16 2-16 0s16-2 16 0ZM4 5v14c0 3 16 3 16 0V5M4 12c0 3 16 3 16 0',
  globe:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18',spark:'m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z'
};
@Component({
  selector:'app-icon',
  template:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path [attr.d]="path()"/></svg>',
  styles:':host{display:inline-flex;width:1.25em;height:1.25em;flex-shrink:0;align-items:center;vertical-align:middle}svg{width:100%;height:100%;overflow:visible}',
  changeDetection:ChangeDetectionStrategy.OnPush
})
export class Icon { name=input<IconName>('server'); path=()=>paths[this.name()]; }
