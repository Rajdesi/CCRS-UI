import { Component, OnInit } from '@angular/core';
import { ChartConfiguration, ChartType } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ViewChild } from '@angular/core';


interface DashboardResponse {
  userCount: number;
  totalTransaction: number;
  avgTotalSpend: number;
  categoryPercentages: {
    foodAndDiningPct: number;
    shoppingPct: number;
    transportPct: number;
    travelPct: number;
    groceriesPct: number;
    billsAndUtilitiesPct: number;
    otherPct: number;
  };
}


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [BaseChartDirective, CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
  
})
export class DashboardComponent implements OnInit {
  userCount = 0;
  avgSpend = 0;
  totalTransactions = 0;

  public pieChartData: ChartConfiguration['data'] = {
    labels: ['Food', 'Shopping', 'Transport', 'Travel', 'Groceries', 'Bills', 'Other'],
    datasets: [{ data: [], backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4CAF50', '#9966FF', '#FF9F40', '#C9CBCF'] }]
  };
  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;


  public pieChartType: ChartType = 'pie';

  public pieChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: { position: 'top' }
    }
  };

  public pieChartPlugins = [
    {
      id: 'displayData',
      afterDraw(chart: any) {
        const { ctx } = chart;
        const meta = chart.getDatasetMeta(0);
        const dataset = chart.data.datasets[0].data;

        ctx.save();
        meta.data.forEach((element: any, index: number) => {
          const { x, y } = element.tooltipPosition();
          ctx.fillStyle = '#fff';
          ctx.font = 'bold 14px Arial';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(dataset[index] + ' %', x, y);
        });
      }
    }
  ];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<DashboardResponse>('https://ccrs-api-cefqdhaba0gwdnfd.centralindia-01.azurewebsites.net/api/DashboardDeil')
      .subscribe(data => {
        // Assign table values
        this.userCount = data.userCount;
        this.avgSpend = data.avgTotalSpend;
        this.totalTransactions = data.totalTransaction;

        // Update pie chart data dynamically
        this.pieChartData.datasets[0].data = [
          data.categoryPercentages.foodAndDiningPct,
          data.categoryPercentages.shoppingPct,
          data.categoryPercentages.transportPct,
          data.categoryPercentages.travelPct,
          data.categoryPercentages.groceriesPct,
          data.categoryPercentages.billsAndUtilitiesPct,
          data.categoryPercentages.otherPct
        ];
        this.chart?.update();
      });
  }
}
