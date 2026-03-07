import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'searchFilter',
  standalone: true,
})
export class SearchFilterPipe implements PipeTransform {
  transform<T extends { name?: string; title?: string; department?: string }>(
    values: T[],
    query: string,
  ): T[] {
    if (!query.trim()) {
      return values;
    }

    const normalizedQuery = query.toLowerCase();
    return values.filter((value) => {
      const name = value.name?.toLowerCase() ?? '';
      const title = value.title?.toLowerCase() ?? '';
      const department = value.department?.toLowerCase() ?? '';
      return (
        name.includes(normalizedQuery) ||
        title.includes(normalizedQuery) ||
        department.includes(normalizedQuery)
      );
    });
  }
}
