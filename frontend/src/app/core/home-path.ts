import { SessionService } from './session.service';

/** Home route after sign-in: dashboard for managers, POS for cashiers, inventory otherwise. */
export function homePathFor(session: SessionService): string {
  if (session.canViewReports()) {
    return '/dashboard';
  }

  if (session.canCompleteSales()) {
    return '/pos';
  }

  return '/inventory';
}
