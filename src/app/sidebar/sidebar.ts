import { Component } from '@angular/core';
import { RouterLinkActive, RouterLink } from '@angular/router';
import { ChangeDetectionStrategy } from '@angular/core';
import { ButtonModule } from 'primeng/button';

interface MenuItems {
    label: string;
    link?: string;
    childrenItems?: MenuItems[];
}

@Component({
    selector: 'trk-sidebar',
    imports: [RouterLinkActive, RouterLink, ButtonModule],
    templateUrl: './sidebar.html',
    styleUrl: './sidebar.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar {
    readonly navItems: MenuItems[] = [
        {
            label: 'Record',
            childrenItems: [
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
            childrenItems: [
                {
                    label: 'Dashboard',
                    link: 'dashboard',
                }
            ]
        },
        {
            label: 'Settings',
            link: 'settings',
        },
        {
            label: 'About',
            link: 'about',
        }
    ];
    isCollapsed: boolean = true;
}
