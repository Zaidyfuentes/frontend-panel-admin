import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopbarComponent } from '../components/topbar/topbar.component';
import { SidebarComponent } from '../components/sidebar/sidebar.component';
import { ToastComponent } from '../components/toast/toast.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, TopbarComponent, SidebarComponent, ToastComponent],
  template: `
    <div class="flex h-screen">

      <!-- SIDEBAR (expande/colapsa al hover) -->
      <div
        (mouseenter)="sidebarOpen.set(true)"
        (mouseleave)="sidebarOpen.set(false)"
        class="h-screen"
      >
        <app-sidebar [open]="sidebarOpen()" />
      </div>

      <!-- CONTENIDO DERECHO -->
      <div class="flex flex-col flex-1 min-h-screen overflow-hidden" style="background:#F0F2F5;">
        <app-topbar />

        <main class="p-6 flex-1 overflow-y-auto">
          <router-outlet />
        </main>
      </div>
    </div>

    <app-toast></app-toast>
  `,
})
export class AdminLayoutComponent {
  sidebarOpen = signal(false);
}
