import { Component } from "@angular/core";
import { NgFor } from "@angular/common";

interface MenuItem {
  name: string;
  description: string;
  emoji: string;
  tag: string;
  tagColor: string;
  prices: { label: string; amount: number }[];
  whatsappMsg: string;
}

@Component({
  selector: "app-menu",
  standalone: true,
  // imports: [NgFor],
  template: `
    <section id="menu" class="px-5 py-16 max-w-lg mx-auto">
      <!-- Section header -->
      <div class="text-center mb-12">
        <p
          class="text-xs font-medium tracking-[0.25em] uppercase mb-3"
          style="color: #f97316;"
        >
          — Nuestro menú —
        </p>
        <h2 class="font-display text-4xl font-bold" style="color: #f5f0e8;">
          Dos opciones,<br /><em>puro sabor</em>
        </h2>
      </div>

      <!-- Menu cards -->
      <div class="flex flex-col gap-6">
        @for (item of menuItems; track item.name) {
          <div
            class="group relative rounded-3xl overflow-hidden transition-transform duration-300 active:scale-[0.98]"
            style="background: linear-gradient(145deg, #1c1a10, #2a2618); border: 1px solid rgba(249,115,22,0.12);"
          >
            <!-- Top accent line -->
            <div
              class="h-px w-full"
              style="background: linear-gradient(to right, transparent, rgba(249,115,22,0.5), transparent)"
            ></div>

            <div class="p-6">
              <!-- Image placeholder + info row -->
              <div class="flex items-start gap-5">
                <!-- Image placeholder -->
                <div
                  class="flex-shrink-0 w-24 h-24 rounded-2xl flex items-center justify-center relative overflow-hidden"
                  style="background: linear-gradient(135deg, #2a2618, #3a3520); border: 1px solid rgba(249,115,22,0.15);"
                >
                  <span class="text-5xl">{{ item.emoji }}</span>
                  <!-- subtle glow -->
                  <div
                    class="absolute inset-0 opacity-20 blur-xl"
                    style="background: #f97316;"
                  ></div>
                </div>

                <!-- Info -->
                <div class="flex-1 min-w-0 pt-1">
                  <!-- Tag -->
                  <span
                    class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase mb-2"
                    [style]="'background:' + item.tagColor + '; color:#fff;'"
                  >
                    {{ item.tag }}
                  </span>
                  <h3
                    class="font-display text-xl font-bold leading-tight mb-1"
                    style="color: #f5f0e8;"
                  >
                    {{ item.name }}
                  </h3>
                  <p class="text-xs leading-relaxed" style="color: #7a7260;">
                    {{ item.description }}
                  </p>
                </div>
              </div>

              <!-- Divider -->
              <div
                class="mt-5 mb-4 h-px opacity-10"
                style="background: #f5f0e8;"
              ></div>

              <!-- Prices row -->
              <div class="flex items-center gap-3 mb-5">
                @for (price of item.prices; track price.label) {
                  <div
                    class="flex-1 rounded-2xl px-4 py-3 text-center"
                    style="background: rgba(249,115,22,0.06); border: 1px solid rgba(249,115,22,0.12);"
                  >
                    <p
                      class="text-[10px] font-medium tracking-widest uppercase mb-1"
                      style="color: #7a7260;"
                    >
                      {{ price.label }}
                    </p>
                    <p
                      class="font-display text-xl font-bold"
                      style="color: #fb923c;"
                    >
                      \${{ price.amount }}
                    </p>
                  </div>
                }
              </div>

              <!-- Order button -->
              <a
                [href]="'https://wa.me/529999999999?text=' + item.whatsappMsg"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl text-sm font-semibold transition-all duration-200 active:scale-95"
                style="background: rgba(249,115,22,0.1); border: 1px solid rgba(249,115,22,0.3); color: #fb923c;"
              >
                <svg
                  class="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
                  />
                </svg>
                Pedir estos tacos
              </a>
            </div>
          </div>
        }
      </div>
    </section>
  `,
})
export class MenuComponent {
  menuItems: MenuItem[] = [
    {
      name: "Tacos Naturales",
      description:
        "Carne deshebrada, repollo, salsa verde, tomate, cebolla y chile jalapeño",
      emoji: "🥬",
      tag: "Fresco & Natural",
      tagColor: "rgba(34,197,94,0.6)",
      prices: [
        { label: "Media", amount: 75 },
        { label: "Docena", amount: 150 },
      ],
      whatsappMsg: encodeURIComponent(
        "Hola, quiero pedir Tacos Naturales de Takoketo 🥬🌮",
      ),
    },
    {
      name: "Tacos Rancheros",
      description:
        "Carne deshebrada, salsa roja, queso blanco, lechuga y chile jalapeño",
      emoji: "🌶️",
      tag: "Estilo Ranchero",
      tagColor: "rgba(239,68,68,0.6)",
      prices: [
        { label: "Media", amount: 75 },
        { label: "Docena", amount: 150 },
      ],
      whatsappMsg: encodeURIComponent(
        "Hola, quiero pedir Tacos Rancheros de Takoketo 🌶️🌮",
      ),
    },
  ];
}
