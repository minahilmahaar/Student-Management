import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'percentFixed',
  standalone: true
})
export class PercentFixedPipe implements PipeTransform {
  transform(value: number | null | undefined, decimals: number = 2): string {
    const n = typeof value === 'number' && isFinite(value) ? value : 0;
    return (n * 100).toFixed(decimals) + '%';
  }
}
