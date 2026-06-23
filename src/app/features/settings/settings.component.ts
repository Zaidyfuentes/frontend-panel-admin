import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../core/auth/auth.service';

type Tab = 'perfil' | 'contrasena' | 'apariencia';
type AccentColor = 'verde' | 'azul' | 'violeta' | 'naranja';
type FontSize = 'small' | 'medium' | 'large';

const ACCENT_COLORS: Record<AccentColor, { hex: string; label: string }> = {
  verde:   { hex: '#39A900', label: 'Verde SENA' },
  azul:    { hex: '#1d4ed8', label: 'Azul'       },
  violeta: { hex: '#71277A', label: 'Violeta'    },
  naranja: { hex: '#ea580c', label: 'Naranja'    },
};

const SVG_OJO_ABIERTO = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
  <circle cx="12" cy="12" r="3"/>
</svg>`;

const SVG_OJO_CERRADO = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
  <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/>
  <line x1="1" y1="1" x2="23" y2="23"/>
</svg>`;

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  template: `
    <div class="max-w-4xl mx-auto">

      <!-- Encabezado de usuario -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-5 flex items-center gap-4">
        <div class="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0 select-none"
          [style.background]="'rgba(' + accentRgb() + ',0.12)'"
          [style.color]="accentHex()"
          [style.border]="'2px solid rgba(' + accentRgb() + ',0.25)'">
          {{ userInitials() }}
        </div>
        <div>
          <p class="text-lg font-bold text-gray-900 leading-tight">{{ userNombre() }}</p>
          <span class="inline-block mt-1 text-xs font-semibold px-2.5 py-0.5 rounded-full text-white"
            [style.background]="accentHex()">Administrador</span>
        </div>
      </div>

      <!-- Layout: sidebar + contenido -->
      <div class="flex gap-4">

        <!-- Sidebar de tabs -->
        <aside class="w-44 flex-shrink-0">
          <nav class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            @for (tab of tabs; track tab.id) {
              <button
                type="button"
                (click)="activeTab.set(tab.id)"
                class="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors text-left"
                style="border-left: 3px solid transparent;"
                [style.borderLeftColor]="activeTab() === tab.id ? accentHex() : 'transparent'"
                [style.background]="activeTab() === tab.id ? 'rgba(' + accentRgb() + ',0.07)' : ''"
                [style.color]="activeTab() === tab.id ? accentHex() : '#4b5563'"
              >
                <span [innerHTML]="tab.icon"></span>
                {{ tab.label }}
              </button>
            }
          </nav>
        </aside>

        <!-- Panel de contenido -->
        <div class="flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

          <!-- TAB: Perfil -->
          @if (activeTab() === 'perfil') {
            <div class="px-6 py-5">
              <h2 class="text-base font-bold text-gray-900">Información Personal</h2>
              <p class="text-xs text-gray-400 mt-0.5 mb-5">Actualiza tus datos de perfil</p>

              <form [formGroup]="perfilForm" (ngSubmit)="guardarPerfil()" class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-gray-600 mb-1.5">Nombre completo</label>
                  <input formControlName="nombre" type="text" class="settings-input" placeholder="Tu nombre completo" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-gray-600 mb-1.5">Correo electrónico</label>
                  <input formControlName="correo" type="email" class="settings-input" placeholder="correo@ejemplo.com" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-gray-600 mb-1.5">Teléfono</label>
                  <input formControlName="telefono" type="text" class="settings-input" placeholder="3001234567" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-gray-600 mb-1.5">Dirección</label>
                  <input formControlName="direccion" type="text" class="settings-input" placeholder="Calle 123 # 45-67" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-gray-600 mb-1.5">Login (usuario)</label>
                  <input formControlName="login" type="text" class="settings-input" style="background:#f9fafb;cursor:not-allowed;" readonly />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-gray-600 mb-1.5">Cargo</label>
                  <input formControlName="cargo" type="text" class="settings-input" style="background:#f9fafb;cursor:not-allowed;" readonly />
                </div>

                <div class="col-span-2 flex justify-end mt-2 items-center gap-3">
                  @if (perfilGuardado()) {
                    <span class="text-xs font-semibold" [style.color]="accentHex()">✓ Cambios guardados</span>
                  }
                  <button type="submit"
                    class="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    [style.background]="accentHex()">
                    Guardar cambios
                  </button>
                </div>
              </form>
            </div>
          }

          <!-- TAB: Contraseña -->
          @if (activeTab() === 'contrasena') {
            <div class="px-6 py-5">
              <h2 class="text-base font-bold text-gray-900">Cambiar Contraseña</h2>
              <p class="text-xs text-gray-400 mt-0.5 mb-5">Por seguridad, ingresa tu contraseña actual</p>

              <form [formGroup]="passForm" (ngSubmit)="cambiarContrasena()" class="flex flex-col gap-4 max-w-md">

                <div>
                  <label class="block text-xs font-semibold text-gray-600 mb-1.5">Contraseña actual</label>
                  <div class="relative">
                    <input formControlName="actual"
                      [type]="mostrarActual() ? 'text' : 'password'"
                      class="settings-input pr-10" placeholder="••••••••" />
                    <button type="button" (click)="toggleActual()"
                      class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      [innerHTML]="mostrarActual() ? ojoCerrado : ojoAbierto">
                    </button>
                  </div>
                </div>

                <div>
                  <label class="block text-xs font-semibold text-gray-600 mb-1.5">Nueva contraseña</label>
                  <div class="relative">
                    <input formControlName="nueva"
                      [type]="mostrarNueva() ? 'text' : 'password'"
                      class="settings-input pr-10" placeholder="Mín. 8 caracteres" />
                    <button type="button" (click)="toggleNueva()"
                      class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      [innerHTML]="mostrarNueva() ? ojoCerrado : ojoAbierto">
                    </button>
                  </div>
                  @if (passForm.get('nueva')?.errors?.['minlength'] && passForm.get('nueva')?.touched) {
                    <p class="text-xs text-red-500 mt-1">Mínimo 8 caracteres</p>
                  }
                </div>

                <div>
                  <label class="block text-xs font-semibold text-gray-600 mb-1.5">Confirmar nueva contraseña</label>
                  <div class="relative">
                    <input formControlName="confirmar"
                      [type]="mostrarConfirmar() ? 'text' : 'password'"
                      class="settings-input pr-10" placeholder="Repite la contraseña" />
                    <button type="button" (click)="toggleConfirmar()"
                      class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      [innerHTML]="mostrarConfirmar() ? ojoCerrado : ojoAbierto">
                    </button>
                  </div>
                  @if (passForm.errors?.['noCoinciden'] && passForm.get('confirmar')?.touched) {
                    <p class="text-xs text-red-500 mt-1">Las contraseñas no coinciden</p>
                  }
                </div>

                @if (passMsg()) {
                  <p class="text-xs font-semibold"
                    [class.text-green-600]="!passError()"
                    [class.text-red-500]="passError()">
                    {{ passMsg() }}
                  </p>
                }

                <div class="flex justify-end">
                  <button type="submit" [disabled]="passForm.invalid"
                    class="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                    [style.background]="accentHex()">
                    Actualizar contraseña
                  </button>
                </div>
              </form>
            </div>
          }

          <!-- TAB: Apariencia -->
          @if (activeTab() === 'apariencia') {
            <div class="px-6 py-5">
              <h2 class="text-base font-bold text-gray-900">Apariencia</h2>
              <p class="text-xs text-gray-400 mt-0.5 mb-6">Personaliza la interfaz a tu gusto</p>

              <div class="space-y-7">

                <!-- Color de acento -->
                <div>
                  <p class="text-sm font-semibold text-gray-700 mb-3">Color de acento</p>
                  <div class="flex gap-3 flex-wrap">
                    @for (entry of colorEntries; track entry[0]) {
                      <button
                        type="button"
                        (click)="setAccentColor(entry[0])"
                        class="w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 focus:outline-none"
                        [style.background]="entry[1].hex"
                        [title]="entry[1].label"
                      >
                        @if (accentColor() === entry[0]) {
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                          </svg>
                        }
                      </button>
                    }
                  </div>
                </div>

                <!-- Tamaño de fuente -->
                <div>
                  <p class="text-sm font-semibold text-gray-700 mb-3">Tamaño de fuente</p>
                  <div class="flex items-end gap-5">

                    <button type="button" (click)="setFontSize('small')"
                      class="flex flex-col items-center gap-1.5"
                      [style.color]="fontSize() === 'small' ? accentHex() : '#6b7280'">
                      <span class="font-bold w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors"
                        style="font-size:12px;"
                        [style.borderColor]="fontSize() === 'small' ? accentHex() : '#e5e7eb'"
                        [style.background]="fontSize() === 'small' ? 'rgba(' + accentRgb() + ',0.08)' : 'white'">
                        A
                      </span>
                      <span style="font-size:10px;" class="font-medium">Pequeña</span>
                    </button>

                    <button type="button" (click)="setFontSize('medium')"
                      class="flex flex-col items-center gap-1.5"
                      [style.color]="fontSize() === 'medium' ? accentHex() : '#6b7280'">
                      <span class="font-bold w-9 h-9 rounded-full flex items-center justify-center border-2 transition-colors"
                        style="font-size:15px;"
                        [style.borderColor]="fontSize() === 'medium' ? accentHex() : '#e5e7eb'"
                        [style.background]="fontSize() === 'medium' ? 'rgba(' + accentRgb() + ',0.08)' : 'white'">
                        A
                      </span>
                      <span style="font-size:10px;" class="font-medium">Normal</span>
                    </button>

                    <button type="button" (click)="setFontSize('large')"
                      class="flex flex-col items-center gap-1.5"
                      [style.color]="fontSize() === 'large' ? accentHex() : '#6b7280'">
                      <span class="font-bold w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors"
                        style="font-size:18px;"
                        [style.borderColor]="fontSize() === 'large' ? accentHex() : '#e5e7eb'"
                        [style.background]="fontSize() === 'large' ? 'rgba(' + accentRgb() + ',0.08)' : 'white'">
                        A
                      </span>
                      <span style="font-size:10px;" class="font-medium">Grande</span>
                    </button>

                  </div>
                </div>

                <!-- Vista previa -->
                <div class="rounded-xl border-2 p-4"
                  [style.borderColor]="'rgba(' + accentRgb() + ',0.2)'"
                  [style.background]="'rgba(' + accentRgb() + ',0.04)'">
                  <p class="text-xs font-semibold uppercase tracking-wider mb-2" [style.color]="accentHex()">
                    Vista previa
                  </p>
                  <p class="text-gray-800 font-medium" [style.fontSize]="fontSizePx()">
                    Panel de Administración SENA
                  </p>
                  <p class="text-gray-500 mt-1" [style.fontSize]="fontSizeSmPx()">
                    Gestión de Centros de Formación
                  </p>
                </div>

              </div>
            </div>
          }

        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .settings-input {
      width: 100%;
      padding: 9px 12px;
      border: 1.5px solid #e5e7eb;
      border-radius: 10px;
      font-size: 13px;
      color: #1f2937;
      outline: none;
      transition: border-color .15s;
      background: white;
    }
    .settings-input:focus {
      border-color: var(--accent-color, #39A900);
    }
  `],
})
export class SettingsComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly fb = inject(FormBuilder);

  readonly currentUser = this.authService.currentUser;

  readonly userCorreo = computed(() => this.currentUser()?.correo ?? 'usuario@sena.edu.co');
  readonly userNombre = computed(() => {
    const correo = this.currentUser()?.correo ?? 'Usuario';
    return correo.split('@')[0].toUpperCase().replace(/\./g, ' ');
  });
  readonly userInitials = computed(() => {
    const parts = this.userNombre().split(' ');
    return parts.length >= 2
      ? parts[0][0] + parts[1][0]
      : parts[0].slice(0, 2);
  });

  // SVG íconos de visibilidad (usados con [innerHTML] para evitar arrow fn en template)
  readonly ojoAbierto  = SVG_OJO_ABIERTO;
  readonly ojoCerrado  = SVG_OJO_CERRADO;

  // ── Tabs ──────────────────────────────────────────────────────────────────
  readonly activeTab = signal<Tab>('perfil');

  readonly tabs: { id: Tab; label: string; icon: string }[] = [
    {
      id: 'perfil', label: 'Perfil',
      icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>',
    },
    {
      id: 'contrasena', label: 'Contraseña',
      icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>',
    },
    {
      id: 'apariencia', label: 'Apariencia',
      icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path stroke-linecap="round" d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>',
    },
  ];

  // ── Apariencia ────────────────────────────────────────────────────────────
  readonly accentColor = signal<AccentColor>(
    (localStorage.getItem('accent_color') as AccentColor) ?? 'verde'
  );
  readonly fontSize = signal<FontSize>(
    (localStorage.getItem('font_size') as FontSize) ?? 'medium'
  );

  readonly colorEntries = Object.entries(ACCENT_COLORS) as [AccentColor, { hex: string; label: string }][];

  readonly accentHex = computed(() => ACCENT_COLORS[this.accentColor()].hex);
  readonly accentRgb = computed(() => {
    const hex = this.accentHex().replace('#', '');
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `${r},${g},${b}`;
  });

  readonly fontSizePx   = computed(() => ({ small: '13px', medium: '15px', large: '17px' })[this.fontSize()]);
  readonly fontSizeSmPx = computed(() => ({ small: '11px', medium: '13px', large: '15px' })[this.fontSize()]);

  setAccentColor(color: AccentColor): void {
    this.accentColor.set(color);
    localStorage.setItem('accent_color', color);
    document.documentElement.style.setProperty('--accent-color', ACCENT_COLORS[color].hex);
  }

  setFontSize(size: FontSize): void {
    this.fontSize.set(size);
    localStorage.setItem('font_size', size);
    const px = { small: '13px', medium: '15px', large: '17px' }[size];
    document.documentElement.style.setProperty('--app-font-size', px);
  }

  // ── Perfil ────────────────────────────────────────────────────────────────
  readonly perfilGuardado = signal(false);

  readonly perfilForm = this.fb.group({
    nombre:    [''],
    correo:    ['', [Validators.email]],
    telefono:  [''],
    direccion: [''],
    login:     [{ value: '', disabled: true }],
    cargo:     [{ value: 'Administrador', disabled: true }],
  });

  guardarPerfil(): void {
    this.perfilGuardado.set(true);
    setTimeout(() => this.perfilGuardado.set(false), 3000);
  }

  // ── Contraseña ────────────────────────────────────────────────────────────
  readonly mostrarActual    = signal(false);
  readonly mostrarNueva     = signal(false);
  readonly mostrarConfirmar = signal(false);
  readonly passMsg          = signal('');
  readonly passError        = signal(false);

  // Métodos de toggle (sin arrow fn en template)
  toggleActual():    void { this.mostrarActual.set(!this.mostrarActual()); }
  toggleNueva():     void { this.mostrarNueva.set(!this.mostrarNueva()); }
  toggleConfirmar(): void { this.mostrarConfirmar.set(!this.mostrarConfirmar()); }

  readonly passForm = this.fb.group(
    {
      actual:    ['', Validators.required],
      nueva:     ['', [Validators.required, Validators.minLength(8)]],
      confirmar: ['', Validators.required],
    },
    {
      validators: (g) => {
        const n = g.get('nueva')?.value;
        const c = g.get('confirmar')?.value;
        return n && c && n !== c ? { noCoinciden: true } : null;
      },
    }
  );

  cambiarContrasena(): void {
    if (this.passForm.invalid) return;
    this.passMsg.set('✓ Contraseña actualizada correctamente');
    this.passError.set(false);
    this.passForm.reset();
    setTimeout(() => this.passMsg.set(''), 4000);
  }

  // ── Inicialización ────────────────────────────────────────────────────────
  ngOnInit(): void {
    const savedColor = localStorage.getItem('accent_color') as AccentColor;
    if (savedColor && ACCENT_COLORS[savedColor]) {
      document.documentElement.style.setProperty('--accent-color', ACCENT_COLORS[savedColor].hex);
    }
    const savedSize = localStorage.getItem('font_size') as FontSize;
    if (savedSize) {
      const px = { small: '13px', medium: '15px', large: '17px' }[savedSize];
      document.documentElement.style.setProperty('--app-font-size', px);
    }

    const correo = this.currentUser()?.correo ?? '';
    const login  = correo.split('@')[0];
    this.perfilForm.patchValue({ correo, login });
  }
}
