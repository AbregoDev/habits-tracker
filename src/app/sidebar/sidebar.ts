import { Component, signal } from '@angular/core';
import { RouterLinkActive } from '@angular/router';
import { ChangeDetectionStrategy } from '@angular/core';
import { ButtonModule } from 'primeng/button';

interface MenuItems {
    label: string;
    link?: string;
    items?: MenuItems[];
}

@Component({
    selector: 'trk-sidebar',
    imports: [RouterLinkActive, ButtonModule],
    templateUrl: './sidebar.html',
    styleUrl: './sidebar.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar {
    readonly navItems = signal<MenuItems[]>([
        {
            label: 'Record',
            items: [
                {
                    label: 'Coffee',
                    link: 'record/coffee',
                },
                {
                    label: 'Cigarettes',
                    link: 'record/cigarettes',
                },
                {
                    label: 'Drinks',
                    link: 'record/drinks',
                },
            ]
        },
        {
            label: 'Analytics',
            items: [
                {
                    label: 'Dashboard',
                    link: 'dashboard',
                }
            ]
        },
        {
            label: 'Other',
            items: [
                {
                    label: 'Settings',
                    link: 'settings',
                },
                {
                    label: 'About',
                    link: 'about',
                }
            ]
        }
    ]);
}
