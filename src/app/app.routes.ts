import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Home } from './Components/home/home';
import { About } from './Components/about/about';
import { Contact } from './Components/contact/contact';
import { Learning } from './Components/learning/learning';
import { Notfind } from './Components/notfind/notfind';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full', title: 'Angular' },
  { path: 'home', component: Home, title: 'Home' },
  { path: 'about', component: About, title: 'Documentation' },
  { path: 'contact', component: Contact, title: 'Contact' },
  { path: 'learning', component: Learning, title: 'Learning' },
  { path: '**', component: Notfind, title: 'Angular' },
];
