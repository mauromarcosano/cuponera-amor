import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import confetti from 'canvas-confetti';
import { Cupon } from './cupon.model';
import { SurpriseOption } from './models/surprise-pool.model';
import { CUPONES, FECHAS_PIPA, PLANES_SORPRESA, TEXTOS } from './data/cuponera-content';
import { GiphyServiceService } from './services/giphy-service.service';

const COUPONS_STORAGE_KEY = 'loveCoupons_v7';
const SURPRISE_STORAGE_KEY = 'dailySurprise_v7';
const HISTORY_STORAGE_KEY = 'surpriseHistory_v7';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgClass, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, OnDestroy {
  readonly textos = TEXTOS;
  surprisePool: SurpriseOption[] = PLANES_SORPRESA;
  initialCoupons: Cupon[] = CUPONES;

  surprise: SurpriseOption | null = null;
  surpriseTimeLeft: string = '';
  isSpinning: boolean = false;
  isPipaSeason: boolean = false;
  surpriseMode: 'pipa' | 'rosario' = 'rosario';

  timeLeftString: string = '';
  selectedCategory: 'todos' | 'pipa' | 'rosario' = 'todos';

  daysTogether: number = 0;
  hoursTogether: string = '00';
  minsTogether: string = '00';
  secsTogether: string = '00';

  pendingCoupon: Cupon | null = null;
  showResetConfirm: boolean = false;
  toastMessage: string | null = null;

  private clockIntervalId: ReturnType<typeof setInterval> | null = null;
  private timerIntervalId: ReturnType<typeof setInterval> | null = null;
  private toastTimeoutId: ReturnType<typeof setTimeout> | null = null;
  private readonly startTimestamp = new Date(2025, 11, 22, 0, 0, 0).getTime();

  coupons: Cupon[] = [];
  currentGifUrl: string | null = null;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private giphyService: GiphyServiceService
  ) {
    this.coupons = this.cloneInitialCoupons();
    this.surpriseMode = this.detectCurrentLocationMode();
    this.isPipaSeason = this.surpriseMode === 'pipa';
  }

  get activeSurprisePool(): SurpriseOption[] {
    return this.surpriseMode === 'pipa'
      ? this.surprisePool.filter(o => o.place === 'pipa' || o.place === 'ambos')
      : this.surprisePool.filter(o => o.place === 'rosario' || o.place === 'ambos');
  }

  get filteredCoupons(): Cupon[] {
    if (this.selectedCategory === 'todos') {
      return this.coupons;
    }
    return this.coupons.filter(c => c.category === this.selectedCategory);
  }

  get redeemedCount(): number {
    return this.coupons.filter(c => c.isRedeemed).length;
  }

  get pipaCount(): number {
    return this.coupons.filter(c => c.category === 'pipa').length;
  }

  get rosarioCount(): number {
    return this.coupons.filter(c => c.category === 'rosario').length;
  }

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.loadSavedCoupons();
    this.checkDailySurprise();
    this.updateClock();
    this.updateTimers();

    this.clockIntervalId = setInterval(() => this.updateClock(), 1000);
    this.timerIntervalId = setInterval(() => this.updateTimers(), 60000);
  }

  ngOnDestroy(): void {
    if (this.clockIntervalId) clearInterval(this.clockIntervalId);
    if (this.timerIntervalId) clearInterval(this.timerIntervalId);
    if (this.toastTimeoutId) clearTimeout(this.toastTimeoutId);
  }

  private cloneInitialCoupons(): Cupon[] {
    return this.initialCoupons.map(c => ({
      ...c,
      options: c.options ? [...c.options] : undefined
    }));
  }

  private loadSavedCoupons(): void {
    const savedCouponsJson = localStorage.getItem(COUPONS_STORAGE_KEY);
    if (!savedCouponsJson) {
      this.coupons = this.cloneInitialCoupons();
      return;
    }

    try {
      const savedCoupons: Cupon[] = JSON.parse(savedCouponsJson);
      this.coupons = this.initialCoupons.map(initCoupon => {
        const saved = savedCoupons.find(c => c.id === initCoupon.id);
        if (!saved) {
          return {
            ...initCoupon,
            options: initCoupon.options ? [...initCoupon.options] : undefined
          };
        }
        return {
          ...initCoupon,
          options: initCoupon.options ? [...initCoupon.options] : undefined,
          isRedeemed: saved.isRedeemed,
          lastRedeemed: saved.lastRedeemed ?? initCoupon.lastRedeemed,
          userNote: saved.userNote || ''
        };
      });
    } catch {
      this.coupons = this.cloneInitialCoupons();
    }
  }

  private updateClock(): void {
    const diff = Math.max(0, Date.now() - this.startTimestamp);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    this.daysTogether = days;
    this.hoursTogether = String(hours).padStart(2, '0');
    this.minsTogether = String(mins).padStart(2, '0');
    this.secsTogether = String(secs).padStart(2, '0');
  }

  private detectCurrentLocationMode(): 'pipa' | 'rosario' {
    const now = new Date();
    const start = new Date(`${FECHAS_PIPA.inicio}T00:00:00`);
    const end = new Date(`${FECHAS_PIPA.fin}T23:59:59`);
    return now >= start && now <= end ? 'pipa' : 'rosario';
  }

  setCategory(category: 'todos' | 'pipa' | 'rosario'): void {
    this.selectedCategory = category;
  }

  setSurpriseMode(mode: 'pipa' | 'rosario'): void {
    this.surpriseMode = mode;
  }

  selectCouponOption(coupon: Cupon, option: string): void {
    if (coupon.isRedeemed) return;
    coupon.userNote = option;
  }

  redeemCoupon(id: number): void {
    const index = this.coupons.findIndex(c => c.id === id);
    if (index === -1) return;
    const coupon = this.coupons[index];

    if (coupon.requiresInput) {
      if (!coupon.userNote || coupon.userNote.trim().length < 3) {
        this.showToast('Escribí qué querés primero 🃏');
        return;
      }
    }

    if (coupon.options?.length && !coupon.userNote) {
      this.showToast('Elegí qué género querés ver 🎬');
      return;
    }

    if (coupon.cooldownHours) {
      const now = Date.now();
      if (coupon.lastRedeemed && now - coupon.lastRedeemed < coupon.cooldownHours * 3600000) {
        this.showToast(`Bancá un toque: vuelve en ${this.timeLeftString}`);
        return;
      }

      this.coupons[index].lastRedeemed = now;
      this.coupons[index].isRedeemed = false;
      this.saveState();
      this.triggerConfetti();
      this.updateTimers();
      this.showToast('¡Listo! Sacale captura y pedimelo 🥤');
      return;
    }

    if (!coupon.isRedeemed) {
      this.pendingCoupon = coupon;
    }
  }

  confirmRedeem(): void {
    if (!this.pendingCoupon) return;
    const index = this.coupons.findIndex(c => c.id === this.pendingCoupon!.id);
    if (index !== -1) {
      this.coupons[index].isRedeemed = true;
      this.saveState();
      this.triggerConfetti();
      this.showToast(`Canjeado: ${this.coupons[index].title} ❤️`);
    }
    this.pendingCoupon = null;
  }

  cancelRedeem(): void {
    this.pendingCoupon = null;
  }

  requestResetAll(): void {
    this.showResetConfirm = true;
  }

  cancelResetAll(): void {
    this.showResetConfirm = false;
  }

  confirmResetAll(): void {
    this.showResetConfirm = false;
    this.coupons = this.cloneInitialCoupons();
    this.surprise = null;
    this.currentGifUrl = null;
    this.surpriseTimeLeft = '';
    this.timeLeftString = '';

    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(COUPONS_STORAGE_KEY);
      localStorage.removeItem(SURPRISE_STORAGE_KEY);
      localStorage.removeItem(HISTORY_STORAGE_KEY);
    }
    this.showToast('Cuponera reiniciada 🔄');
  }

  saveState(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(this.coupons));
    }
  }

  checkDailySurprise(): void {
    const savedData = localStorage.getItem(SURPRISE_STORAGE_KEY);
    if (!savedData) return;

    try {
      const parsedData = JSON.parse(savedData);
      if (parsedData.timestamp) {
        const now = Date.now();
        const twentyFourHours = 24 * 60 * 60 * 1000;

        if (now - parsedData.timestamp < twentyFourHours) {
          this.surprise = parsedData.surprise;
          this.currentGifUrl = parsedData.gifUrl;
        } else {
          localStorage.removeItem(SURPRISE_STORAGE_KEY);
          this.surprise = null;
        }
      }
    } catch {
      localStorage.removeItem(SURPRISE_STORAGE_KEY);
    }
  }

  openSurprise(): void {
    if (this.surprise || this.isSpinning) return;

    this.isSpinning = true;

    let history: string[] = [];
    if (isPlatformBrowser(this.platformId)) {
      const savedHistory = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (savedHistory) {
        try {
          history = JSON.parse(savedHistory);
        } catch {
          history = [];
        }
      }
    }

    const activePool = this.activeSurprisePool;

    let availableOptions = activePool.filter(option => !history.includes(option.text));

    if (availableOptions.length === 0) {
      availableOptions = activePool;
      history = [];
    }

    const randomIndex = Math.floor(Math.random() * availableOptions.length);
    const selectedOption = availableOptions[randomIndex];
    const rating = selectedOption.category === 'picante' ? 'r' : 'g';

    this.giphyService.getRandomGif(selectedOption.query, rating).subscribe(url => {
      setTimeout(() => {
        this.surprise = selectedOption;
        this.currentGifUrl = url;

        if (isPlatformBrowser(this.platformId)) {
          const dataToSave = {
            timestamp: Date.now(),
            surprise: selectedOption,
            gifUrl: url
          };
          localStorage.setItem(SURPRISE_STORAGE_KEY, JSON.stringify(dataToSave));

          history.push(selectedOption.text);
          localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
        }

        this.isSpinning = false;
        this.triggerConfetti();
        this.updateTimers();
      }, 1000);
    });
  }

  onSurpriseChange(event: Event): void {
    const selectEl = event.target as HTMLSelectElement;
    const selectedText = selectEl.value;
    const newOption = this.surprisePool.find(s => s.text === selectedText);
    if (!newOption) return;

    this.isSpinning = true;
    const rating = newOption.category === 'picante' ? 'r' : 'g';

    this.giphyService.getRandomGif(newOption.query, rating).subscribe(url => {
      this.surprise = newOption;
      this.currentGifUrl = url;
      this.isSpinning = false;
      this.triggerConfetti();

      if (isPlatformBrowser(this.platformId)) {
        const savedData = localStorage.getItem(SURPRISE_STORAGE_KEY);
        if (savedData) {
          const parsed = JSON.parse(savedData);
          localStorage.setItem(
            SURPRISE_STORAGE_KEY,
            JSON.stringify({
              ...parsed,
              surprise: newOption,
              gifUrl: url
            })
          );
        }
      }
    });
  }

  updateTimers(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const now = Date.now();

    const cravingCoupon = this.coupons.find(c => c.cooldownHours);
    if (cravingCoupon && cravingCoupon.lastRedeemed) {
      const diff = now - cravingCoupon.lastRedeemed;
      const cooldownMs = cravingCoupon.cooldownHours! * 3600000;

      if (diff < cooldownMs) {
        const remaining = cooldownMs - diff;
        const hours = Math.floor(remaining / 3600000);
        const minutes = Math.floor((remaining % 3600000) / 60000);
        this.timeLeftString = `${hours}h ${minutes}m`;
      } else {
        this.timeLeftString = '';
      }
    } else {
      this.timeLeftString = '';
    }

    const savedData = localStorage.getItem(SURPRISE_STORAGE_KEY);
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        if (parsedData.timestamp) {
          const twentyFourHours = 24 * 60 * 60 * 1000;
          const diffSurprise = parsedData.timestamp + twentyFourHours - now;

          if (diffSurprise > 0) {
            const hours = Math.floor(diffSurprise / 3600000);
            const minutes = Math.floor((diffSurprise % 3600000) / 60000);
            this.surpriseTimeLeft = `${hours}h ${minutes}m`;
          } else {
            this.surpriseTimeLeft = '';
            this.surprise = null;
          }
        }
      } catch {
        this.surpriseTimeLeft = '';
      }
    }
  }

  showToast(message: string): void {
    this.toastMessage = message;
    if (this.toastTimeoutId) clearTimeout(this.toastTimeoutId);
    this.toastTimeoutId = setTimeout(() => {
      this.toastMessage = null;
    }, 3000);
  }

  triggerConfetti(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#e91e63', '#ff69b4', '#f48fb1', '#ff8a65']
    });
  }
}
