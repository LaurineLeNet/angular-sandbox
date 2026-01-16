import {enableProdMode, mergeApplicationConfig, NgZone} from '@angular/core';
import {NavigationStart, Router} from '@angular/router';

import {getSingleSpaExtraProviders, singleSpaAngular} from 'single-spa-angular';
import {environment} from './environments/environment';
import {singleSpaPropsSubject} from './single-spa/single-spa-props';
import {appConfig} from './app/app.config';
import {bootstrapApplication} from '@angular/platform-browser';
import {App} from './app/app';

if (environment.production) {
  enableProdMode();
}

const lifecycles = singleSpaAngular({
  bootstrapFunction: singleSpaProps => {
    singleSpaPropsSubject.next(singleSpaProps);

    // Étape cruciale : On fusionne la config de votre app avec les providers de Single-SPA
    const singleSpaProviders = getSingleSpaExtraProviders();
    const finalConfig = mergeApplicationConfig(appConfig, { providers: singleSpaProviders });

    // On démarre l'application en mode Standalone
    return bootstrapApplication(App, finalConfig);
  },
  template: '<app-root />',
  Router,
  NavigationStart,
  NgZone,
});

export const bootstrap = lifecycles.bootstrap;
export const mount = lifecycles.mount;
export const unmount = lifecycles.unmount;
