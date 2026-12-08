import { Component, ChangeDetectionStrategy, input, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';

/**
 * Celular desenhado em CSS, no formato de um iPhone atual (proporção 71,5 × 146,6 mm).
 * A tela de conversa imita o WhatsApp do iOS; as outras telas (localização, foto, voz)
 * são as animações da seção Funcionalidades.
 * `tilted` inclina o aparelho em perspectiva (só na abertura, só em telas largas).
 */
@Component({
  selector: 'app-phone-mockup',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="phone" [class.phone-lg]="size() === 'large'" [class.tilted]="tilted()">
      <div class="phone-body">
        <span class="side-btn btn-action" aria-hidden="true"></span>
        <span class="side-btn btn-vol-up" aria-hidden="true"></span>
        <span class="side-btn btn-vol-down" aria-hidden="true"></span>
        <span class="side-btn btn-power" aria-hidden="true"></span>
        <div class="phone-bezel">
          <div class="phone-screen">
            <div class="island" aria-hidden="true"><span class="lens"></span></div>
            @switch (screen()) {
              @case ('chat') {
                @let chat = i18n.t().features.phoneMockup.chat;
                <div class="status-bar" aria-hidden="true">
                  <span class="status-time">9:41</span>
                  <span class="status-icons">
                    <svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1"/></svg>
                    <svg width="15" height="11" viewBox="0 0 15 11"><path d="M7.5 2.2c2.1 0 4 .8 5.4 2.1l1.1-1.1A9.2 9.2 0 0 0 7.5.6 9.2 9.2 0 0 0 1 3.2l1.1 1.1A7.6 7.6 0 0 1 7.5 2.2Zm0 3.2c1.2 0 2.3.5 3.1 1.2l1.1-1.1a6 6 0 0 0-8.4 0l1.1 1.1c.8-.7 1.9-1.2 3.1-1.2Zm0 3.2c.4 0 .8.2 1 .4L7.5 10 6.5 9c.2-.2.6-.4 1-.4Z"/></svg>
                    <svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="18" height="8" rx="1.8"/><path d="M23 4v4c.8-.3 1.3-1.1 1.3-2S23.8 4.3 23 4Z" opacity=".45"/></svg>
                  </span>
                </div>
                <div class="wa-header" aria-hidden="true">
                  <svg class="wa-back" width="11" height="18" viewBox="0 0 11 18"><path d="M9.5 1.5 2 9l7.5 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  <img class="wa-avatar" src="pasto_legal_vetor.svg" alt="" />
                  <div class="wa-id">
                    <div class="wa-name">Pasto Legal</div>
                    <div class="wa-status">online</div>
                  </div>
                  <svg class="wa-icon" width="22" height="15" viewBox="0 0 22 15"><rect x="1" y="1.5" width="13" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M15 6 20.5 2.5v10L15 9Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
                  <svg class="wa-icon" width="17" height="17" viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
                </div>
                <div class="wa-chat">
                  <div class="msg sent" style="animation-delay: 0.4s">
                    <span>{{ chat.ask }}</span>
                    <span class="msg-meta">08:15
                      <svg class="ticks" width="16" height="10" viewBox="0 0 16 10" aria-hidden="true"><path d="M1 5.5 3.8 8.3 9.6 1.7M6.6 8.3 12.4 1.7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </span>
                  </div>
                  <div class="msg received msg-mapa" style="animation-delay: 1.0s">
                    <img class="mapa-real" src="fotos/mapa-biomassa-tailandia.webp" width="520" height="492" [alt]="chat.mapAlt" />
                    <span class="msg-meta">08:15</span>
                  </div>
                  <div class="msg received" style="animation-delay: 1.6s">
                    <p>{{ chat.replyStart }}<strong>{{ chat.farm }}</strong>{{ chat.replyMiddle }}<strong>{{ chat.month }}</strong>{{ chat.replyEnd }}</p>
                    <p class="mt-1">{{ chat.explain }}</p>
                    <span class="msg-meta">08:16</span>
                  </div>
                </div>
                <div class="wa-input" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 18 18"><path d="M9 2v14M2 9h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
                  <span class="wa-field">{{ chat.inputPlaceholder }}</span>
                  <svg width="20" height="17" viewBox="0 0 20 17"><path d="M2.5 4.5h3l1.6-2h5.8l1.6 2h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="10" cy="9.8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
                  <svg width="14" height="19" viewBox="0 0 14 19"><rect x="4" y="1" width="6" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M1.5 9a5.5 5.5 0 0 0 11 0M7 14.5V18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
                </div>
              }
              @case ('location') {
                <div class="location-screen">
                  <div class="loc-pin">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div class="loc-bubble">&#x1F4CD; {{ i18n.t().features.phoneMockup.location.bubble }}</div>
                </div>
              }
              @case ('scanner') {
                <div class="scanner-screen">
                  <div class="scanner-frame">
                    <div class="scanner-line"></div>
                  </div>
                  <div class="scanner-label">{{ i18n.t().features.phoneMockup.scanner.label }}</div>
                </div>
              }
              @case ('voice') {
                <div class="voice-screen">
                  <div class="voice-waves">
                    @for (i of voiceBars; track i) {
                      <div class="voice-bar" [style.animation-delay]="i * 0.08 + 's'"></div>
                    }
                  </div>
                  <div class="voice-label">{{ i18n.t().features.phoneMockup.voice.label }}</div>
                  <div class="voice-text">{{ i18n.t().features.phoneMockup.voice.text }}</div>
                </div>
              }
            }
            <div class="home-indicator" aria-hidden="true"></div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* ── Aparelho ─────────────────────────────────────────────── */
    .phone {
      --w: 240px;
      --r: 38px;          /* raio externo ≈ 15% da largura, como no iPhone 15/16 */
      width: var(--w);
      position: relative;
    }
    .phone-lg { --w: 304px; --r: 48px; }

    /* Aro de titânio (2 px) */
    .phone-body {
      position: relative;
      aspect-ratio: 71.5 / 146.6;
      border-radius: var(--r);
      padding: 2px;
      background: linear-gradient(140deg, #9aa0a6 0%, #4a4f54 18%, #2b2f33 50%, #4a4f54 82%, #8d9399 100%);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,0.3),
        0 2px 4px rgba(0,0,0,0.10),
        0 12px 24px -6px rgba(0,0,0,0.16),
        0 36px 60px -18px rgba(0,0,0,0.22);
    }
    /* Bisel preto fino (6 px) */
    .phone-bezel {
      height: 100%;
      border-radius: calc(var(--r) - 2px);
      padding: 6px;
      background: #050607;
    }
    .phone-screen {
      position: relative;
      height: 100%;
      border-radius: calc(var(--r) - 8px);
      overflow: hidden;
      overflow: clip;
      clip-path: inset(0 round calc(var(--r) - 8px));
      isolation: isolate;
      display: flex;
      flex-direction: column;
      background: #0b141a;
    }

    /* Botões laterais */
    .side-btn {
      position: absolute;
      width: 3px;
      border-radius: 2px;
      background: linear-gradient(90deg, #3b3f43, #7d8389);
    }
    .btn-action   { left: -2px;  top: 17%; height: 4.5%; }
    .btn-vol-up   { left: -2px;  top: 25%; height: 8%; }
    .btn-vol-down { left: -2px;  top: 35%; height: 8%; }
    .btn-power    { right: -2px; top: 28%; height: 12%; background: linear-gradient(90deg, #7d8389, #3b3f43); }

    /* Dynamic Island com a lente da câmera */
    .island {
      position: absolute;
      top: calc(var(--w) * 0.035);
      left: 50%;
      transform: translateX(-50%);
      width: 30%;
      height: calc(var(--w) * 0.095);
      background: #000;
      border-radius: 999px;
      z-index: 10;
    }
    .lens {
      position: absolute;
      right: 14%;
      top: 50%;
      width: 28%;
      aspect-ratio: 1;
      max-width: 11px;
      transform: translateY(-50%);
      border-radius: 50%;
      background: radial-gradient(circle at 35% 35%, #2a3a5a 0%, #0c1322 55%, #05070c 100%);
    }

    .home-indicator {
      position: absolute;
      bottom: 6px;
      left: 50%;
      transform: translateX(-50%);
      width: 36%;
      height: 4px;
      border-radius: 4px;
      background: rgba(255,255,255,0.75);
      z-index: 10;
    }

    /* Inclinação em perspectiva: leve, para o mapa e o texto continuarem nítidos */
    /* Só em telas largas; no celular o aparelho fica reto */
    @media (min-width: 1024px) {
      .tilted {
        transform: perspective(2000px) rotateY(-9deg) rotateX(2.5deg);
        transform-origin: 60% 50%;
      }
      .tilted .phone-body {
        /* Espessura da lateral visível (lado direito, pela rotação) */
        box-shadow:
          inset 0 1px 0 rgba(255,255,255,0.3),
          1.5px 0 0 #50555a,
          3px 0 0 #2a2e31,
          0 2px 4px rgba(0,0,0,0.18),
          14px 16px 28px -8px rgba(0,0,0,0.42),
          34px 44px 64px -20px rgba(0,0,0,0.55);
      }
      :host-context(html[data-theme="light"]) .tilted .phone-body {
        box-shadow:
          inset 0 1px 0 rgba(255,255,255,0.3),
          1.5px 0 0 #50555a,
          3px 0 0 #2a2e31,
          0 2px 4px rgba(0,0,0,0.10),
          14px 16px 28px -8px rgba(0,0,0,0.18),
          34px 44px 64px -20px rgba(0,0,0,0.24);
      }
      /* O botão de ligar fica por fora da espessura lateral */
      .tilted .btn-power { right: -5px; }
    }
    @media (min-width: 1024px) and (prefers-reduced-motion: no-preference) {
      .tilted { transition: transform 0.6s ease; }
      .tilted:hover { transform: perspective(2000px) rotateY(-4deg) rotateX(1deg); }
    }

    /* ── WhatsApp do iOS (tema escuro do site) ───────────────── */
    .status-bar {
      flex: none;
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: calc(var(--w) * 0.155);
      padding: 0 calc(var(--w) * 0.085) 0 calc(var(--w) * 0.1);
      color: #fff;
      background: #1f2c34;
      font-family: -apple-system, 'SF Pro Text', 'Segoe UI', Roboto, sans-serif;
    }
    .status-time { font-size: 13px; font-weight: 600; letter-spacing: -0.2px; }
    .status-icons { display: flex; gap: 4px; align-items: center; }
    .status-icons svg { fill: currentColor; }

    .wa-header {
      flex: none;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 4px 12px 8px 10px;
      background: #1f2c34;
      color: #e9edef;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .wa-back { color: #00a884; flex: none; }
    .wa-avatar {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      object-fit: contain;
      padding: 3px;
      background: #fff;
      flex: none;
    }
    .wa-id { flex: 1; min-width: 0; line-height: 1.2; }
    .wa-name { font-size: 13px; font-weight: 600; }
    .wa-status { font-size: 10px; opacity: 0.75; }
    .wa-icon { color: #00a884; flex: none; margin-left: 6px; }

    /* Conversa ancorada embaixo, como no app: o mais recente fica perto do campo */
    .wa-chat {
      flex: 1;
      min-height: 0;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      gap: 5px;
      padding: 8px 8px 6px;
      background: #0b141a;
    }
    .msg {
      max-width: 82%;
      padding: 5px 8px 4px;
      border-radius: 8px;
      font-size: 11px;
      line-height: 1.35;
      position: relative;
      opacity: 0;
      box-shadow: 0 1px 0.5px rgba(0,0,0,0.13);
    }
    .msg p { margin: 0; }
    .msg.sent {
      background: #005c4b;
      color: #e9edef;
      align-self: flex-end;
      border-top-right-radius: 2px;
      animation: msg-appear 0.5s ease forwards;
    }
    .msg.received {
      background: #202c33;
      color: #e9edef;
      align-self: flex-start;
      border-top-left-radius: 2px;
      animation: msg-appear 0.5s ease forwards;
    }
    .msg.received + .msg.received { border-top-left-radius: 8px; }
    .msg-meta {
      float: right;
      display: inline-flex;
      align-items: center;
      gap: 2px;
      margin: 3px 0 -2px 8px;
      font-size: 9px;
      color: rgba(233,237,239,0.6);
    }
    .ticks { color: #53bdeb; }
    .msg-mapa { padding: 3px; max-width: 78%; }
    .msg-mapa .msg-meta { margin-right: 4px; }
    .mapa-real {
      display: block;
      width: 100%;
      height: auto;
      border-radius: 6px;
    }

    .wa-input {
      flex: none;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 6px 12px calc(var(--w) * 0.075);
      background: #1f2c34;
      color: #8696a0;
    }
    .wa-field {
      flex: 1;
      height: 26px;
      display: flex;
      align-items: center;
      padding: 0 10px;
      border-radius: 13px;
      background: #2a3942;
      font-size: 11px;
      color: #8696a0;
    }

    /* ── WhatsApp do iOS (tema claro do site) ────────────────── */
    :host-context(html[data-theme="light"]) .phone-screen,
    :host-context(html[data-theme="light"]) .wa-chat { background: #efeae2; }
    :host-context(html[data-theme="light"]) .status-bar,
    :host-context(html[data-theme="light"]) .wa-header,
    :host-context(html[data-theme="light"]) .wa-input {
      background: #f6f6f6;
      color: #111b21;
    }
    :host-context(html[data-theme="light"]) .wa-header { border-bottom-color: rgba(0,0,0,0.08); }
    :host-context(html[data-theme="light"]) .wa-avatar { box-shadow: 0 0 0 1px rgba(0,0,0,0.08); }
    :host-context(html[data-theme="light"]) .wa-status { color: #54656f; opacity: 1; }
    :host-context(html[data-theme="light"]) .wa-input { color: #54656f; }
    :host-context(html[data-theme="light"]) .wa-field {
      background: #fff;
      color: #667781;
      box-shadow: inset 0 0 0 1px rgba(0,0,0,0.06);
    }
    :host-context(html[data-theme="light"]) .msg.sent { background: #d9fdd3; color: #111b21; }
    :host-context(html[data-theme="light"]) .msg.received { background: #fff; color: #111b21; }
    :host-context(html[data-theme="light"]) .msg-meta { color: #667781; }
    :host-context(html[data-theme="light"]) .home-indicator { background: rgba(0,0,0,0.85); }
    /* Telas de Funcionalidades no claro: um verde bem leve em vez de branco chapado */
    :host-context(html[data-theme="light"]) .location-screen,
    :host-context(html[data-theme="light"]) .scanner-screen,
    :host-context(html[data-theme="light"]) .voice-screen {
      background: radial-gradient(circle at 50% 45%, rgba(34, 99, 9, 0.08), transparent 65%), #f4f7f2;
    }

    /* ── Telas da seção Funcionalidades ──────────────────────── */
    .location-screen {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
      background: var(--color-azul-deep);
    }
    .loc-pin {
      width: 60px;
      height: 60px;
      background: var(--color-verde-bio);
      border-radius: 50% 50% 50% 4px;
      transform: rotate(-45deg);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 10px 40px var(--color-verde-glow);
      animation: pin-bounce 2s ease-in-out infinite;
    }
    .loc-pin svg {
      transform: rotate(45deg);
      width: 28px;
      height: 28px;
      color: var(--color-azul-deep);
    }
    .loc-bubble {
      position: absolute;
      bottom: 30%;
      background: #005C4B;
      padding: 0.6rem 1rem;
      border-radius: 12px 12px 12px 0;
      font-size: 0.7rem;
      color: #e9edef;
      animation: bubble-up 2s ease-in-out infinite alternate;
    }

    .scanner-screen {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
      background: var(--color-azul-deep);
    }
    .scanner-frame {
      width: 180px;
      height: 130px;
      border: 2px solid var(--color-verde-bio);
      border-radius: 8px;
      position: relative;
      overflow: hidden;
      background: linear-gradient(135deg, rgba(45, 204, 112, 0.05), rgba(45, 204, 112, 0.02));
    }
    .scanner-line {
      position: absolute;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(90deg, transparent, var(--color-verde-bio), transparent);
      box-shadow: 0 0 15px var(--color-verde-glow);
      animation: scan-line 2.5s ease-in-out infinite;
    }
    .scanner-label {
      margin-top: 1rem;
      font-family: var(--font-family-mono);
      font-size: 0.65rem;
      color: var(--color-verde-bio);
      letter-spacing: 1px;
    }

    .voice-screen {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1.5rem;
      padding: 1.5rem;
      background: var(--color-azul-deep);
    }
    .voice-waves {
      display: flex;
      align-items: center;
      gap: 4px;
      height: 60px;
    }
    .voice-bar {
      width: 4px;
      background: var(--color-verde-bio);
      border-radius: 4px;
      animation: voice-wave 1s ease-in-out infinite;
    }
    .voice-label {
      font-family: var(--font-family-mono);
      font-size: 0.65rem;
      color: var(--color-text-muted);
      letter-spacing: 1px;
    }
    .voice-text {
      font-size: 0.75rem;
      color: var(--color-verde-bio);
      text-align: center;
      font-family: var(--font-family-mono);
      animation: type-text 2s steps(30) infinite;
      overflow: hidden;
      white-space: nowrap;
      border-right: 2px solid var(--color-verde-bio);
      max-width: 200px;
    }
  `]
})
export class PhoneMockupComponent {
  readonly i18n = inject(I18nService);
  screen = input<'chat' | 'location' | 'scanner' | 'voice'>('chat');
  size = input<'large' | 'small'>('large');
  tilted = input(false);

  voiceBars = Array.from({ length: 24 }, (_, i) => i);
}
