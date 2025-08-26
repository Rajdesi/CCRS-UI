import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { provideCharts } from 'ng2-charts';
import { Chart, registerables } from 'chart.js';

// ✅ Register all chart.js components globally
Chart.register(...registerables);

bootstrapApplication(App, {
  ...appConfig,
  providers: [
    ...appConfig.providers,
    provideCharts()
  ]
}).catch((err) => console.error(err));
