import { Component, OnInit } from '@angular/core';
import { Perfume } from '../../models/perfume.model';
import { HttpClient } from '@angular/common/http';
import { PerfumeService } from '../../services/perfume.service';

@Component({
  selector: 'app-perfume',
  imports: [],
  templateUrl: './perfume.component.html',
  styleUrl: './perfume.component.css',
  standalone:true
})
export class PerfumeComponent implements OnInit {

  perfumes:Perfume[] = []
  
  constructor(private perfumeService:PerfumeService){}
  ngOnInit(): void {
   this.perfumeService.getAll().subscribe({
    next: (body) => this.perfumes = body,
    error: (err) => console.error(err)
   })
  }


}
