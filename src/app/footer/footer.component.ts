import { Component, ChangeDetectionStrategy } from '@angular/core';


@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  styles: [`
    .site-footer {
      text-align: center;
      padding: 1.5rem;
      color: var(--text-secondary);
      font-size: 0.85rem;
      border-top: 1px solid var(--border-subtle);
      background: var(--bg-primary);
      backdrop-filter: blur(8px);
    }
    .footer-accent { color: var(--accent); }
  `],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <footer class="site-footer" role="contentinfo">
      <span class="footer-accent">&copy;</span> {{ currentYear }} - Youssef Massaoudi | Full Stack Consultant Java / Angular
    </footer>
  `
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
