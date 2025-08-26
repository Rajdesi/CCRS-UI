import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-process-data',
  templateUrl: './process-data.html',
  styleUrls: ['./process-data.css']
})
export class ProcessDataComponent {
  file1: File | null = null;
  file2: File | null = null;

  constructor(private http: HttpClient) {}

  // onFile1Selected(event: any) {
  //   this.file1 = event.target.files[0];
  // }

  // onFile2Selected(event: any) {
  //   this.file2 = event.target.files[0];
  // }
  onFile1Selected(event: any) {
  const file = event.target.files[0];
  if (file && file.name.toLowerCase().endsWith('.csv')) {
    this.file1 = file;
  } else {
    alert('Please upload a valid CSV file.');
    event.target.value = ''; // reset input
    this.file1 = null;
  }
}

onFile2Selected(event: any) {
  const file = event.target.files[0];
  if (file && file.name.toLowerCase().endsWith('.csv')) {
    this.file2 = file;
  } else {
    alert('Please upload a valid CSV file.');
    event.target.value = ''; // reset input
    this.file2 = null;
  }
}

  onSubmit() {
    if (!this.file1 || !this.file2) {
      alert('Please select both CSV files!');
      return;
    }

    const formData = new FormData();
    formData.append('userFile', this.file1);
    formData.append('transactionFile', this.file2);

    this.http.post('https://ccrs-api-cefqdhaba0gwdnfd.centralindia-01.azurewebsites.net/api/ProcessUPIData', formData)
      .subscribe({
        next: (res) => {
          console.log('Upload success', res);
          alert('Files uploaded successfully!');
        },
        error: (err) => {
          console.error('Upload failed', err);
          alert('File upload failed!');
        }
      });
  }
}
