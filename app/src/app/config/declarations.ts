// _neu_generated_code__dont_modify_directly_
import { NeutrinosAuthGuardService } from 'neutrinos-oauth-client';
import { PageNotFoundComponent } from '../not-found.component';
import { LayoutComponent } from '../layout/layout.component';
import { ImgSrcDirective } from '../directives/imgSrc.directive';
import { APP_INITIALIZER } from '@angular/core';
import { NDataSourceService } from '../n-services/n-dataSorce.service';
import { environment } from '../../environments/environment';
import { NLocaleResource } from '../n-services/n-localeResources.service';
import { NAuthGuardService } from 'neutrinos-seed-services';
import { ArtImgSrcDirective } from '../directives/artImgSrc.directive';
import { localesService } from '../../../baseClasses/localesService';

window['neutrinos'] = {
  environments: environment,
};

//CORE_REFERENCE_IMPORTS
//CORE_REFERENCE_IMPORT-track_applicationComponent
import { track_applicationComponent } from '../components/track_application.component';
//CORE_REFERENCE_IMPORT-main_layoutComponent
import { main_layoutComponent } from '../components/main_layout.component';
//CORE_REFERENCE_IMPORT-getDraftApplications
import { getDraftApplications } from '../resolver/getDraftApplications.resolver';
//CORE_REFERENCE_IMPORT-application_dashboardComponent
import { application_dashboardComponent } from '../components/application_dashboard.component';
//CORE_REFERENCE_IMPORT-dashboardResolver
import { dashboardResolver } from '../resolver/dashboardResolver.resolver';
//CORE_REFERENCE_IMPORT-dashboardServices
import { dashboardServices } from '../sd-services/dashboardServices';
//CORE_REFERENCE_IMPORT-plicy_formComponent
import { plicy_formComponent } from '../components/plicy_form.component';
//CORE_REFERENCE_IMPORT-dashboardComponent
import { dashboardComponent } from '../components/dashboard.component';
//CORE_REFERENCE_IMPORT-loginComponent
import { loginComponent } from '../components/login.component';

/**
 * Reads datasource object and injects the datasource object into window object
 * Injects the imported environment object into the window object
 *
 */
export function startupServiceFactory(startupService: NDataSourceService) {
  return () => {
    return new Promise((resolve, reject) => {
      startupService.getDataSource().then(() => {
        localesService.init().then(() => {
          resolve(null);
        });
      });
    });
  };
}

/**
 *bootstrap for @NgModule
 */
export const appBootstrap: any = [LayoutComponent];

/**
 *declarations for @NgModule
 */
export const appDeclarations = [
  ImgSrcDirective,
  LayoutComponent,
  PageNotFoundComponent,
  ArtImgSrcDirective,
  //CORE_REFERENCE_PUSH_TO_DEC_ARRAY
  //CORE_REFERENCE_PUSH_TO_DEC_ARRAY-track_applicationComponent
  track_applicationComponent,
  //CORE_REFERENCE_PUSH_TO_DEC_ARRAY-main_layoutComponent
  main_layoutComponent,
  //CORE_REFERENCE_PUSH_TO_DEC_ARRAY-application_dashboardComponent
  application_dashboardComponent,
  //CORE_REFERENCE_PUSH_TO_DEC_ARRAY-plicy_formComponent
  plicy_formComponent,
  //CORE_REFERENCE_PUSH_TO_DEC_ARRAY-dashboardComponent
  dashboardComponent,
  //CORE_REFERENCE_PUSH_TO_DEC_ARRAY-loginComponent
  loginComponent,
];

/**
 * provider for @NgModule
 */
export const appProviders = [
  NDataSourceService,
  NLocaleResource,
  {
    // Provider for APP_INITIALIZER
    provide: APP_INITIALIZER,
    useFactory: startupServiceFactory,
    deps: [NDataSourceService],
    multi: true,
  },
  NAuthGuardService,
  //CORE_REFERENCE_PUSH_TO_PRO_ARRAY
  //CORE_REFERENCE_PUSH_TO_PRO_ARRAY-getDraftApplications
  getDraftApplications,
  //CORE_REFERENCE_PUSH_TO_PRO_ARRAY-dashboardResolver
  dashboardResolver,
  //CORE_REFERENCE_PUSH_TO_PRO_ARRAY-dashboardServices
  dashboardServices,
];

/**
 * Routes available for bApp
 */

// CORE_REFERENCE_PUSH_TO_ROUTE_ARRAY_START
export const appRoutes = [
  {
    path: 'login',
    component: loginComponent,
    canActivate: [NeutrinosAuthGuardService],
  },
  {
    path: 'dashboard',
    component: dashboardComponent,
    canActivate: [NeutrinosAuthGuardService],
  },
  {
    path: 'policy-form',
    component: plicy_formComponent,
    resolve: { data: dashboardResolver },
    canActivate: [NeutrinosAuthGuardService],
  },
  {
    path: 'application-dashboard',
    component: application_dashboardComponent,
    resolve: { data: getDraftApplications },
  },
  {
    path: 'app',
    component: main_layoutComponent,
    canActivate: [NeutrinosAuthGuardService],
    children: [
      {
        path: 'dashboard',
        component: application_dashboardComponent,
        resolve: { data: getDraftApplications },
        canActivate: [NeutrinosAuthGuardService],
      },
      {
        path: 'policy-form',
        component: plicy_formComponent,
        resolve: { data: dashboardResolver },
        canActivate: [NeutrinosAuthGuardService],
      },
      {
        path: 'policy-form/:policyid',
        component: plicy_formComponent,
        resolve: { data: dashboardResolver },
        canActivate: [NeutrinosAuthGuardService],
      },
      {
        path: 'track-form',
        component: track_applicationComponent,
        canActivate: [NeutrinosAuthGuardService],
      },
    ],
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' },
];
// CORE_REFERENCE_PUSH_TO_ROUTE_ARRAY_END
