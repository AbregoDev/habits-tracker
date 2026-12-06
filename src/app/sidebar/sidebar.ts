import { Component, ElementRef, inject, signal } from '@angular/core';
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
    host: { '(document:click)': 'onDocumentClick($event)' },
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
    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
    readonly isCollapsed = signal(true);

    toggle(): void {
        this.isCollapsed.update(v => !v);
    }

    onDocumentClick(event: Event): void {
        if (!this.isCollapsed() && !event.composedPath().includes(this.host.nativeElement)) {
            this.isCollapsed.set(true);
        }
    }
}
