import {Component} from '@angular/core';
import {TranslatePipe} from '@ngx-translate/core';

const BASES = 'GATTACAGCTTGACCA'.split('');

/** Ilustracja do pracy magisterskiej: sygnał z nanoporu odczytywany na zasady DNA. */
@Component({
  selector: 'basecalling-signal',
  templateUrl: './basecalling-signal.component.html',
  styleUrl: './basecalling-signal.component.scss',
  imports: [TranslatePipe],
  host: {'aria-hidden': 'true'}
})
export class BasecallingSignalComponent {

  readonly bases = BASES;
  readonly signal = this.buildSignal();

  private buildSignal(): string {
    const level: Record<string, number> = {A: 22, C: 50, G: 78, T: 104};
    const samples = 7;
    const step = 640 / (BASES.length * samples);
    let path = '';
    BASES.forEach((base, i) => {
      for (let s = 0; s < samples; s++) {
        const n = i * samples + s;
        const noise = Math.sin(n * 12.9898) * 7;
        path += `${n ? 'L' : 'M'}${(n * step).toFixed(1)} ${(level[base] + noise).toFixed(1)}`;
      }
    });
    return path;
  }
}
