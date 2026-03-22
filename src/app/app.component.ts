import { Component } from '@angular/core';
import { HeroComponent } from './hero/hero.component';
import { MenuComponent } from './menu/menu.component';
import { CtaComponent } from './cta/cta.component';
import { WhatsappFabComponent } from './whatsapp-fab/whatsapp-fab.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeroComponent, MenuComponent, CtaComponent, WhatsappFabComponent],
  template: `
    <main>
      <app-hero />
      <app-menu />
      <app-cta />
      <app-whatsapp-fab />
    </main>
  `,
})
export class AppComponent {}
