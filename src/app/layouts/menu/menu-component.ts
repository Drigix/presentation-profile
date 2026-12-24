import { afterNextRender, Component, DestroyRef, DOCUMENT, inject, Input, signal } from '@angular/core';
import { MenuItem } from '../../models/menu-item.model';
import { Profile } from '../../models/profile.model';
import { COMMON_IMPORTS, LANGUAGE_COMPONENTS } from '../../shared/component-imports';
import { PreferencesService } from '../../shared/services/preferences.service';

@Component({
  selector: 'menu-view',
  templateUrl: 'menu-component.html',
  styleUrls: ['./menu-component.scss'],
  standalone: true,
  imports: [COMMON_IMPORTS, LANGUAGE_COMPONENTS],
  host: { '(document:keydown.escape)': 'menuOpen.set(false)' }
})
export class MenuComponent {

  @Input() profile?: Profile;

  readonly preferences = inject(PreferencesService);
  readonly menuItems = this.loadMenuOptions();
  readonly selectedMenuItem = signal<string | undefined>(undefined);
  readonly menuOpen = signal(false);

  constructor() {
    const document = inject(DOCUMENT);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const visible = new Set<string>();
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target.id);
          } else {
            visible.delete(entry.target.id);
          }
        }
        this.selectedMenuItem.set(this.menuItems.find(item => visible.has(item.key!))?.key);
      }, { rootMargin: '-30% 0px -69% 0px' });

      for (const item of this.menuItems) {
        const section = document.getElementById(item.key!);
        if (section) {
          observer.observe(section);
        }
      }
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  private loadMenuOptions(): MenuItem[] {
    return [
      { key: 'experience', label: 'menu.experience' },
      { key: 'skills', label: 'menu.skills' },
      { key: 'projects', label: 'menu.projects' },
      { key: 'publications', label: 'menu.publications' },
      { key: 'education', label: 'menu.education' },
      { key: 'certificates', label: 'menu.certificates' },
      { key: 'about', label: 'menu.about' },
      { key: 'contact', label: 'menu.contact' }
    ];
  }
}
