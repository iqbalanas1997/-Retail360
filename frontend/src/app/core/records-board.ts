import { afterNextRender, type Injector } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map, startWith } from 'rxjs';

function pathOf(router: Router): string {
  return router.url.split('?')[0] ?? '';
}

export function watchRecordsNavigation(
  router: Router,
  injector: Injector,
  basePath: string,
  onNavigate: (successMessage: string) => void,
): void {
  afterNextRender(
    () => {
      router.events
        .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
        .subscribe((event) => {
          const path = event.urlAfterRedirects.split('?')[0] ?? '';
          if (!path.startsWith(basePath)) {
            return;
          }

          onNavigate(readNavigationSuccess(router));
        });
    },
    { injector },
  );
}

export function readNavigationSuccess(router: Router): string {
  const candidates = [
    router.getCurrentNavigation()?.extras?.state,
    router.lastSuccessfulNavigation()?.extras?.state,
    history.state,
  ];
  for (const state of candidates) {
    if (state && typeof state === 'object' && 'success' in state && typeof state.success === 'string') {
      return state.success;
    }
  }

  return '';
}

export function recordsDetailOpen(router: Router, basePath: string) {
  const read = () => {
    const path = pathOf(router);
    return path !== basePath && path.startsWith(`${basePath}/`);
  };

  return toSignal(
    router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => read()),
      startWith(read()),
    ),
    { initialValue: read() },
  );
}

export function recordsSelectedId(router: Router, basePath: string) {
  const read = () => {
    const path = pathOf(router);
    if (!path.startsWith(`${basePath}/`)) {
      return null;
    }

    const rest = path.slice(basePath.length + 1);
    if (!rest || rest === 'new') {
      return null;
    }

    return rest.split('/')[0] || null;
  };

  return toSignal(
    router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => read()),
      startWith(read()),
    ),
    { initialValue: read() },
  );
}

export function recordsCreating(router: Router, basePath: string) {
  const read = () => pathOf(router) === `${basePath}/new`;

  return toSignal(
    router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => read()),
      startWith(read()),
    ),
    { initialValue: read() },
  );
}
