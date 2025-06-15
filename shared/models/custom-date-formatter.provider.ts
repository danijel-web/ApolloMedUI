import { CalendarDateFormatter, DateFormatterParams } from 'angular-calendar';
import { Injectable } from '@angular/core';
import { format } from 'date-fns';
import { enUS } from 'date-fns/locale';

@Injectable()
export class CustomDateFormatter extends CalendarDateFormatter {

  public override monthViewColumnHeader({ date, locale }: DateFormatterParams): string {
    return format(date, 'EEE', { locale: enUS });
  }
}