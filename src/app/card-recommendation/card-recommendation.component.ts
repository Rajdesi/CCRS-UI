import { Component, OnInit } from '@angular/core';
import { CardRecommendationSearch, CardRecommendationService } from '../services/card-recommendation.service';
import { CardRecommendation } from '../models/card-recommendation.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-card-recommendation',
  templateUrl: './card-recommendation.component.html',
  styleUrls: ['./card-recommendation.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule],
})
export class CardRecommendationComponent implements OnInit {
  recommendations: CardRecommendation[] = [];
  pagedData: CardRecommendation[] = [];

  cardTypes: string[] = [];
  cardNames: string[] = [];

  selectedCardType: string = '';
  selectedCardName: string = '';
  searchEmail: string = '';

  currentPage = 1;
  itemsPerPage = 20;
  totalPages = 1;
  totalCount = 0;

  exporting = false;
  exportMessage = '';
  loading = false;

  constructor(
    private searchService: CardRecommendationSearch,
    private recommendationService: CardRecommendationService
  ) {}

  ngOnInit(): void {
    this.loadRecommendations();
  }

  loadRecommendations(page: number = 1): void {
  this.loading = true;

  this.searchService.getRecommendation(
    page,
    this.itemsPerPage,
    this.selectedCardType,
    this.searchEmail
  ).subscribe({
    next: (res: any) => {
      const items: CardRecommendation[] = res?.data ?? [];
      this.recommendations = items;
      this.pagedData = items;
      this.totalCount = res?.totalCount ?? items.length;
      this.totalPages = Math.ceil(this.totalCount / this.itemsPerPage);
      this.currentPage = page;

      // Populate dropdowns from *all* results (not just current page)
      this.searchService.getRecommendation(1, this.totalCount).subscribe((allRes: any) => {
        const allItems: CardRecommendation[] = allRes?.data ?? [];

        this.cardTypes = Array.from(
          new Set(allItems.map((r: CardRecommendation) => r.cardType))
        );

        this.cardNames = Array.from(
          new Set(allItems.map((r: CardRecommendation) => r.creaditCardName))
        );
      });

      this.loading = false; // ✅ hide spinner once data loaded
    },
    error: (err) => {
      console.error("Error loading recommendations", err);
      this.loading = false; // ✅ also hide spinner on error
    }
  });
}

  applyFilters(): void {
    this.loadRecommendations(1);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.loadRecommendations(this.currentPage + 1);
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.loadRecommendations(this.currentPage - 1);
    }
  }

exportToExcel(): void {
  this.exporting = true;
  this.exportMessage = 'Exporting...';

  this.recommendationService.getRecommendation().subscribe({
    next: (res: any) => {
      console.log('Export API response:', res);

      // ✅ Adjust based on actual API shape
      const data: any[] = Array.isArray(res?.data) ? res.data : (Array.isArray(res) ? res : []);

      if (!data || data.length === 0) {
        this.exportMessage = '⚠ No data to export';
        this.exporting = false;
        setTimeout(() => this.exportMessage = '', 2000);
        return;
      }

      // ensure plain objects
      const plainData = data.map(d => ({ ...d }));

      const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(plainData);
      const wb: XLSX.WorkBook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Recommendations');

      const excelBuffer: any = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
      const blob: Blob = new Blob([excelBuffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
      });

      saveAs(blob, `Card_Recommendations_${new Date().toISOString().slice(0,10)}.xlsx`);

      this.exportMessage = '✅ Export complete!';
      this.exporting = false;
      setTimeout(() => this.exportMessage = '', 10000);
    },
    error: (err) => {
      console.error('Export failed', err);
      this.exportMessage = '❌ Export failed!';
      this.exporting = false;
      setTimeout(() => this.exportMessage = '', 10000);
    }
  });
}

}
