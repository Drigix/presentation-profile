import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Profile } from '../../models/profile.model';
import { ScrollToDirective } from '../../shared/directives/scroll-to.directive';

@Component({
  selector: 'contact-section',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  imports: [TranslatePipe, ScrollToDirective],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactComponent {

  readonly profile = input.required<Profile>();
  readonly copied = signal(false);
  readonly phone = computed(() => this.profile().phone!.replace(/(\d{3})(?=\d)/g, '$1 '));
  readonly year = new Date().getFullYear();

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile().email!);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    } catch {
    }
  }
}
