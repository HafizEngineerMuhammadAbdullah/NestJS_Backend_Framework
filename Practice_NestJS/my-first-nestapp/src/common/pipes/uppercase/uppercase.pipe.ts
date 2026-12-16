import { ArgumentMetadata, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class UppercasePipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    if(typeof value === 'string') 
      return value.toUpperCase();
    return value;
  }
}

// Password + Random value(Salt) = Hash (Difficult to use ready made hash list)
// Password + Salt different = hash different
