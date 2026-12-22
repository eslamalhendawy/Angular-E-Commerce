import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'description',
})
export class DescriptionPipe implements PipeTransform {
  transform(value: string): string {
    const words = value.split(" ");

    if(words.length <= 3){
      return value;
    }
    return words.slice(0,3).join(" ") + "...";
  }
}
