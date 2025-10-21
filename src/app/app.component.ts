import { Component } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, RouterLinkWithHref],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css',
    standalone:true
})
export class AppComponent {
  title = 'projeto-interceptor';
}
