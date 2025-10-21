import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { Component, computed } from '@angular/core';
import { PerfumeComponent } from './components/perfume/perfume.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    {
        path:'login', component:LoginComponent
    },
    {
        path:'perfumes', component: PerfumeComponent, canActivate:[authGuard]
    }
];
