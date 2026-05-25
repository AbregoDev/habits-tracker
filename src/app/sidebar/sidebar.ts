import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MenuItem, PrimeIcons } from 'primeng/api';
import { ChangeDetectionStrategy } from '@angular/core';
import { MenuModule } from 'primeng/menu';

@Component({
    selector: 'trk-sidebar',
    imports: [MenuModule, RouterLinkActive],
    templateUrl: './sidebar.html',
    styleUrl: './sidebar.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar {
    readonly navItems = signal<MenuItem[]>([
        {
            label: 'Record',
            items: [
                {
                    label: 'Cigarretes',
                    icon: PrimeIcons.PLUS,
                    routerLink: 'record/cigarretes',
                },
                {
                    label: 'Drinks',
                    icon: PrimeIcons.PLUS,
                    routerLink: 'record/drinks',
                }
            ]
        },
        {
            label: 'Analytics',
            items: [
                {
                    label: 'Dashboard',
                    icon: PrimeIcons.CHART_BAR,
                }
            ]
        },
        {
            label: 'Other',
            items: [
                {
                    label: 'Settings',
                    icon: PrimeIcons.COG,
                },
                {
                    label: 'About',
                    icon: PrimeIcons.INFO_CIRCLE,
                }
            ]
        }
    ]);
}
