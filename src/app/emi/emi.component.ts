import { Component } from '@angular/core';
import { EmiService } from '../services/emi.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-emi',
  standalone: true,
  imports: [CommonModule,RouterModule,FormsModule],
  templateUrl: './emi.component.html',
  styleUrl: './emi.component.less'
})
export class EmiComponent {
  

  emiResult:any;
  errorMessage: string='';
  
  formData={
    principal:'',
    annualInterestRate:'',
    tenureInMonth:''
  }

  constructor(private emiService:EmiService){}

  calculate(){
    this.emiService.calculateEMi(this.formData).subscribe({
      next:(res)=>{
        this.emiResult=res;
        this.errorMessage='';
        
    //this.renderChart();
      },
      error:(err)=>{
        this.errorMessage="Invalid Input!";
      }
    })
  }

  download() {
  this.emiService.downloadPdf(this.formData)
    .subscribe(blob => {
      const fileURL = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = fileURL;
      link.download = 'emi-report.pdf';
      link.click();
    });
}

// renderChart() {

//   const labels = this.emiResult.schedule.map((s: any) => "M" + s.month);
//   const principalData = this.emiResult.schedule.map((s: any) => s.principalComponent);
//   const interestData = this.emiResult.schedule.map((s: any) => s.interestComponent);

//   new Chart("emiChart", {
//     type: 'line',
//     data: {
//       labels: labels,
//       datasets: [
//         {
//           label: 'Principal',
//           data: principalData,
//           borderColor: 'green',
//           fill: false
//         },
//         {
//           label: 'Interest',
//           data: interestData,
//           borderColor: 'red',
//           fill: false
//         }
//       ]
//     }
//   });
//}



}
