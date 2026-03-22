import { Component } from "@angular/core";

@Component({
  selector: "app-hero",
  standalone: true,
  template: `
    <section
      class="relative min-h-svh flex flex-col items-center justify-center px-5 pt-16 pb-12 overflow-hidden"
    >
      <!-- Background decorative elements -->
      <div class="absolute inset-0 bg-grain pointer-events-none z-0"></div>
      <div
        class="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl pointer-events-none z-0"
        style="background: radial-gradient(circle, #f97316 0%, transparent 70%)"
      ></div>
      <div
        class="absolute bottom-0 right-0 w-64 h-64 rounded-full opacity-5 blur-2xl pointer-events-none z-0"
        style="background: #fbbf24"
      ></div>

      <!-- Decorative taco emoji circles -->
      <div
        class="absolute top-12 left-6 text-4xl opacity-15 animate-bounce-slow select-none pointer-events-none"
      >
        🌮
      </div>
      <div
        class="absolute top-24 right-8 text-2xl opacity-10 animate-bounce-slow-delay select-none pointer-events-none"
      >
        🌶️
      </div>
      <div
        class="absolute bottom-20 left-10 text-3xl opacity-10 animate-bounce-slow select-none pointer-events-none"
      >
        🧅
      </div>

      <!-- Content -->
      <div
        class="relative z-10 flex flex-col items-center text-center max-w-sm mx-auto gap-6"
      >
        <!-- Badge -->
        <div
          class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-medium tracking-widest uppercase"
          style="border-color: rgba(249,115,22,0.3); background: rgba(249,115,22,0.08); color: #fb923c;"
        >
          <span
            class="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse"
          ></span>
          Abierto hoy
        </div>

        <!-- Logo -->
        <div>
          <img
            src="logo-takoketo.webp"
            alt="Takoketo"
            class="w-52 mx-auto"
            style="filter: drop-shadow(0 0 32px rgba(249,115,22,0.35));"
          />
          <div
            class="mt-3 h-px w-24 mx-auto opacity-40"
            style="background: linear-gradient(to right, transparent, #f97316, transparent)"
          ></div>
        </div>

        <!-- Subtitle -->
        <p
          class="font-display text-xl italic font-normal leading-snug"
          style="color: #d4c9b0;"
        >
          Tacos naturales y rancheros<br />listos para disfrutar
        </p>

        <!-- Description -->
        <p class="text-sm font-light tracking-wide" style="color: #7a7260;">
          Ordena fácil por WhatsApp en segundos
        </p>

        <!-- CTA Button -->
        <a
          href="https://wa.me/529999999999?text=Hola%2C%20quiero%20hacer%20un%20pedido%20de%20Takoketo%20🌮"
          target="_blank"
          rel="noopener noreferrer"
          class="group relative mt-2 flex items-center gap-3 px-8 py-4 rounded-2xl font-medium text-base transition-all duration-300 active:scale-95 shadow-xl overflow-hidden"
          style="background: linear-gradient(135deg, #f97316, #ea580c); color: #fff; box-shadow: 0 8px 32px rgba(249,115,22,0.4);"
        >
          <!-- Shimmer -->
          <span
            class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style="background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent)"
          ></span>
          <!-- WhatsApp icon -->
          <svg
            class="w-5 h-5 relative z-10 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
            />
          </svg>
          <span class="relative z-10">Pedir por WhatsApp</span>
        </a>

        <!-- Scroll hint -->
        <div
          class="mt-8 flex flex-col items-center gap-2 animate-bounce opacity-40"
        >
          <span
            class="text-xs tracking-widest uppercase"
            style="color: #7a7260;"
            >Ver menú</span
          >
          <svg
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
            style="color: #7a7260;"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      @keyframes bounce-slow {
        0%,
        100% {
          transform: translateY(0);
        }
        50% {
          transform: translateY(-8px);
        }
      }
      .animate-bounce-slow {
        animation: bounce-slow 3s ease-in-out infinite;
      }
      .animate-bounce-slow-delay {
        animation: bounce-slow 3s ease-in-out 1.5s infinite;
      }
    `,
  ],
})
export class HeroComponent {}
