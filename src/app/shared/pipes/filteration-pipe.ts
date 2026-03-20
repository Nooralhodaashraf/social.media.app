import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filteration',
})
export class FilterationPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
