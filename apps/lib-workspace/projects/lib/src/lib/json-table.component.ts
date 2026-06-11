import { Component, computed, input, signal } from '@angular/core';

@Component({
  selector: 'lib-json-table',
  standalone: true,
  imports: [],
  templateUrl: './json-table.component.html',
  styleUrl: './json-table.component.scss'
})
export class JsonTableComponent {
  // Inputs
  data = input<any[]>([]);
  columns = input<string[] | undefined>(undefined);
  pageSize = input<number>(10);
  title = input<string>('JSON Data');

  // Local State
  searchText = signal<string>('');
  sortColumn = signal<string | null>(null);
  sortDirection = signal<'asc' | 'desc'>('asc');
  currentPage = signal<number>(1);
  expandedRow = signal<any | null>(null);
  customPageSize = signal<number | null>(null);

  // Auto-detect columns if not provided
  computedColumns = computed(() => {
    const customCols = this.columns();
    if (customCols && customCols.length > 0) {
      return customCols;
    }
    const items = this.data();
    if (!items || items.length === 0) {
      return [];
    }
    
    // Extract unique keys from all rows (handles sparse objects)
    const allKeys = new Set<string>();
    items.forEach(item => {
      if (item && typeof item === 'object') {
        Object.keys(item).forEach(key => allKeys.add(key));
      }
    });
    return Array.from(allKeys);
  });

  // Calculate actual page size using fallback to input if not customized
  effectivePageSize = computed(() => {
    return this.customPageSize() ?? this.pageSize();
  });

  // Filtered Data based on search
  filteredData = computed(() => {
    const items = this.data();
    const search = this.searchText().toLowerCase().trim();
    const cols = this.computedColumns();

    if (!search) {
      return items;
    }

    return items.filter(item => {
      if (!item) return false;
      return cols.some(col => {
        const val = item[col];
        if (val === null || val === undefined) return false;
        if (typeof val === 'object') {
          return JSON.stringify(val).toLowerCase().includes(search);
        }
        return String(val).toLowerCase().includes(search);
      });
    });
  });

  // Sorted Data based on sortColumn and sortDirection
  sortedData = computed(() => {
    const items = this.filteredData();
    const col = this.sortColumn();
    const dir = this.sortDirection();

    if (!col) {
      return items;
    }

    return [...items].sort((a, b) => {
      let valA = a[col];
      let valB = b[col];

      if (valA === undefined || valA === null) valA = '';
      if (valB === undefined || valB === null) valB = '';

      // Numeric comparison
      if (typeof valA === 'number' && typeof valB === 'number') {
        return dir === 'asc' ? valA - valB : valB - valA;
      }

      // Boolean comparison
      if (typeof valA === 'boolean' && typeof valB === 'boolean') {
        return dir === 'asc' 
          ? (valA ? 1 : 0) - (valB ? 1 : 0) 
          : (valB ? 1 : 0) - (valA ? 1 : 0);
      }

      // Fallback to string comparison
      const strA = String(valA).toLowerCase();
      const strB = String(valB).toLowerCase();

      if (strA < strB) return dir === 'asc' ? -1 : 1;
      if (strA > strB) return dir === 'asc' ? 1 : -1;
      return 0;
    });
  });

  // Paginated Data
  paginatedData = computed(() => {
    const items = this.sortedData();
    const page = this.currentPage();
    const size = this.effectivePageSize();

    const start = (page - 1) * size;
    return items.slice(start, start + size);
  });

  // Total pages count
  totalPages = computed(() => {
    const totalItems = this.filteredData().length;
    const size = this.effectivePageSize();
    return Math.max(1, Math.ceil(totalItems / size));
  });

  // Current records range details
  rangeStart = computed(() => {
    const items = this.filteredData();
    if (items.length === 0) return 0;
    return (this.currentPage() - 1) * this.effectivePageSize() + 1;
  });

  rangeEnd = computed(() => {
    const totalItems = this.filteredData().length;
    const pageEnd = this.currentPage() * this.effectivePageSize();
    return Math.min(totalItems, pageEnd);
  });

  // Generate range of visible page numbers for UI pagination (max 5 pages shown at once)
  visiblePages = computed(() => {
    const current = this.currentPage();
    const total = this.totalPages();
    const maxVisible = 5;
    
    let start = Math.max(1, current - Math.floor(maxVisible / 2));
    let end = Math.min(total, start + maxVisible - 1);

    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    const pages = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  });

  // Action methods
  onSearch(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchText.set(target.value);
    this.currentPage.set(1);
    this.expandedRow.set(null); // Collapse detail views during searches
  }

  clearSearch() {
    this.searchText.set('');
    this.currentPage.set(1);
  }

  toggleSort(column: string) {
    const currentSort = this.sortColumn();
    const currentDir = this.sortDirection();

    if (currentSort === column) {
      if (currentDir === 'asc') {
        this.sortDirection.set('desc');
      } else {
        // Clear sorting
        this.sortColumn.set(null);
        this.sortDirection.set('asc');
      }
    } else {
      this.sortColumn.set(column);
      this.sortDirection.set('asc');
    }
    this.currentPage.set(1);
  }

  setPage(page: number) {
    const total = this.totalPages();
    if (page >= 1 && page <= total) {
      this.currentPage.set(page);
    }
  }

  onPageSizeChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    const size = parseInt(target.value, 10);
    this.customPageSize.set(size);
    this.currentPage.set(1);
  }

  toggleRowExpansion(row: any) {
    if (this.expandedRow() === row) {
      this.expandedRow.set(null);
    } else {
      this.expandedRow.set(row);
    }
  }

  handleCellClick(row: any, col: string) {
    const cellVal = row[col];
    // If it's a complex type (object/array), we toggle the row details view on cell click as well
    if (cellVal && typeof cellVal === 'object') {
      this.toggleRowExpansion(row);
    }
  }

  // Value helpers
  isBoolean(val: any): boolean {
    return typeof val === 'boolean';
  }

  isPrimitive(val: any): boolean {
    return (
      typeof val === 'string' ||
      typeof val === 'number' ||
      typeof val === 'bigint' ||
      val instanceof Date
    );
  }

  getComplexTypeLabel(val: any): string {
    if (Array.isArray(val)) {
      return `Array [${val.length}]`;
    }
    if (val && typeof val === 'object') {
      return `Object {${Object.keys(val).length}}`;
    }
    return 'Complex';
  }

  formatJson(val: any): string {
    return JSON.stringify(val, null, 2);
  }

  formatHeader(key: string): string {
    if (!key) return '';
    // Format camelCase to space separated
    let result = key.replace(/([A-Z])/g, ' $1');
    // Format snake/kebab case
    result = result.replace(/[_-]/g, ' ');
    // Clean and title case
    return result
      .trim()
      .split(/\s+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  // Export as CSV functionality
  exportToCSV() {
    const items = this.sortedData();
    const cols = this.computedColumns();
    if (items.length === 0) return;

    // Build header row
    let csvContent = cols.map(c => `"${this.formatHeader(c)}"`).join(',') + '\n';

    // Build data rows
    items.forEach(item => {
      const rowContent = cols.map(col => {
        const val = item[col];
        if (val === null || val === undefined) {
          return '""';
        }
        if (typeof val === 'object') {
          // Escape quotes for complex json
          const jsonStr = JSON.stringify(val).replace(/"/g, '""');
          return `"${jsonStr}"`;
        }
        // Escape quotes for strings
        const strVal = String(val).replace(/"/g, '""');
        return `"${strVal}"`;
      });
      csvContent += rowContent.join(',') + '\n';
    });

    // Create file blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    const dateStr = new Date().toISOString().slice(0, 10);
    link.setAttribute('download', `${this.title().toLowerCase().replace(/\s+/g, '_')}_export_${dateStr}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
