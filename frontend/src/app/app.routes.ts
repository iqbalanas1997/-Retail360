import { inject } from '@angular/core';
import { Router, Routes, type RedirectFunction } from '@angular/router';

import { PasswordPage } from './account/password-page';
import { AuditPage } from './audit/audit-page';
import { NamedCatalogPage, type NamedCatalogTab } from './catalog/named-catalog-page';
import { ProductFormPage } from './catalog/product-form-page';
import { ProductListPage } from './catalog/product-list-page';
import { authGuard, guestGuard } from './core/auth.guard';
import { homePathFor } from './core/home-path';
import { SessionService } from './core/session.service';
import { CustomerFormPage } from './customers/customer-form-page';
import { CustomerListPage } from './customers/customer-list-page';
import { DashboardPage } from './dashboard/dashboard-page';
import { ExpenseFormPage } from './expenses/expense-form-page';
import { ExpenseListPage } from './expenses/expense-list-page';
import { InventoryHubPage, type InventoryTab } from './inventory/inventory-hub-page';
import { LoginPage } from './login/login-page';
import { Shell } from './shell/shell';
import { PosPage } from './pos/pos-page';
import { PurchaseFormPage } from './purchases/purchase-form-page';
import { PurchaseListPage } from './purchases/purchase-list-page';
import { SaleDetailPage } from './sales/sale-detail-page';
import { SaleListPage } from './sales/sale-list-page';
import { SupplierFormPage } from './suppliers/supplier-form-page';
import { SupplierListPage } from './suppliers/supplier-list-page';
import { UserFormPage } from './users/user-form-page';
import { UserListPage } from './users/user-list-page';

export const routes: Routes = [
  { path: 'login', component: LoginPage, canActivate: [guestGuard] },
  {
    path: '',
    component: Shell,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: shopHomeRedirect() },
      { path: 'dashboard', component: DashboardPage, data: { title: 'Dashboard' } },
      { path: 'catalog/products', component: ProductListPage, data: { title: 'Products' } },
      { path: 'catalog/products/new', component: ProductFormPage, data: { title: 'New product' } },
      { path: 'catalog/products/:id', component: ProductFormPage, data: { title: 'Product' } },
      { path: 'catalog/names', component: NamedCatalogPage, data: { title: 'Catalog names' } },
      { path: 'catalog/categories', redirectTo: catalogNamesRedirect('categories'), pathMatch: 'full' },
      { path: 'catalog/brands', redirectTo: catalogNamesRedirect('brands'), pathMatch: 'full' },
      { path: 'catalog/units', redirectTo: catalogNamesRedirect('units'), pathMatch: 'full' },
      { path: 'inventory', component: InventoryHubPage, data: { title: 'Inventory' } },
      { path: 'inventory/stock', redirectTo: inventoryRedirect('stock'), pathMatch: 'full' },
      { path: 'inventory/locations', redirectTo: inventoryRedirect('locations'), pathMatch: 'full' },
      { path: 'inventory/opening', redirectTo: inventoryMovesRedirect('opening'), pathMatch: 'full' },
      { path: 'inventory/adjustments', redirectTo: inventoryMovesRedirect('adjust'), pathMatch: 'full' },
      { path: 'inventory/transfers', redirectTo: inventoryMovesRedirect('transfer'), pathMatch: 'full' },
      {
        path: 'suppliers',
        component: SupplierListPage,
        data: { title: 'Suppliers' },
        children: [
          { path: 'new', component: SupplierFormPage, data: { title: 'New supplier' } },
          { path: ':id', component: SupplierFormPage, data: { title: 'Supplier' } },
        ],
      },
      {
        path: 'customers',
        component: CustomerListPage,
        data: { title: 'Customers' },
        children: [
          { path: 'new', component: CustomerFormPage, data: { title: 'New customer' } },
          { path: ':id', component: CustomerFormPage, data: { title: 'Customer' } },
        ],
      },
      {
        path: 'purchases',
        component: PurchaseListPage,
        data: { title: 'Purchases' },
        children: [
          { path: 'new', component: PurchaseFormPage, data: { title: 'New purchase' } },
          { path: ':id', component: PurchaseFormPage, data: { title: 'Purchase' } },
        ],
      },
      {
        path: 'expenses',
        component: ExpenseListPage,
        data: { title: 'Expenses' },
        children: [
          { path: 'new', component: ExpenseFormPage, data: { title: 'New expense' } },
          { path: ':id', component: ExpenseFormPage, data: { title: 'Expense' } },
        ],
      },
      { path: 'pos', component: PosPage, data: { title: 'POS' } },
      { path: 'sales', component: SaleListPage, data: { title: 'Sales' } },
      { path: 'account', component: PasswordPage, data: { title: 'Password' } },
      {
        path: 'users',
        component: UserListPage,
        data: { title: 'Users' },
        children: [
          { path: 'new', component: UserFormPage, data: { title: 'New user' } },
          { path: ':id', component: UserFormPage, data: { title: 'User' } },
        ],
      },
      { path: 'audit', component: AuditPage, data: { title: 'Audit' } },
      { path: 'sales/:id', component: SaleDetailPage, data: { title: 'Receipt' } },
      { path: '**', redirectTo: shopHomeRedirect() },
    ],
  },
];

function shopHomeRedirect(): RedirectFunction {
  return () => inject(Router).createUrlTree([homePathFor(inject(SessionService))]);
}

function catalogNamesRedirect(tab: NamedCatalogTab): RedirectFunction {
  return () => inject(Router).createUrlTree(['/catalog/names'], { queryParams: { tab } });
}

function inventoryRedirect(tab: InventoryTab): RedirectFunction {
  return () => inject(Router).createUrlTree(['/inventory'], { queryParams: { tab } });
}

function inventoryMovesRedirect(mode: 'opening' | 'adjust' | 'transfer'): RedirectFunction {
  return () => inject(Router).createUrlTree(['/inventory'], { queryParams: { tab: 'moves', mode } });
}
