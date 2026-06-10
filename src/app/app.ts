import { Component, signal } from '@angular/core';
import { AnnouncementList } from '../components/announcement-list/announcement-list';
import { Footer } from '../components/footer/footer';
import { Header } from '../components/header/header';
import { RightPanel } from '../components/right-panel/right-panel';
import { Sidebar } from '../components/sidebar/sidebar';

@Component({
  selector: 'app-root',
  imports: [Header, Sidebar, AnnouncementList, RightPanel, Footer],
  templateUrl: './app.html'
})
export class App {
  protected readonly title = signal('RMUTP');
}
