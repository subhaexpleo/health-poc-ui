// _neu_generated_code__dont_modify_directly_
/*DEFAULT GENERATED TEMPLATE. DO NOT CHANGE CLASS NAME*/
//CORE_REFERENCE_IMPORTS
//append_imports_start

import { Component, Injector } from '@angular/core'; //_splitter_
import { SDPageCommonService } from 'app/n-services/sd-page-common.service'; //_splitter_
import { SDBaseService } from 'app/n-services/SDBaseService'; //_splitter_
import { NeuServiceInvokerService } from 'app/n-services/service-caller.service'; //_splitter_
import {} from 'neutrinos-oauth-client'; //_splitter_
//append_imports_end

@Component({
  selector: 'bh-login',
  templateUrl: './login.template.html',
  providers: [
    //appendnew_element_providers
  ],
})
export class loginComponent {
  page: any = { dep: {} };
  constructor(
    private __page_injector__: Injector,
    private sdService: SDBaseService,
    public __serviceInvoker__: NeuServiceInvokerService
  ) {
    this.__page_injector__.get(SDPageCommonService).addPageDefaults(this.page);
    this.registerListeners();
    //appendnew_element_inject
  }

  ngOnInit() {
    const bh: any = this.__page_injector__
      .get(SDPageCommonService)
      .constructFlowObject(this);
    {
      this.sd_KLFCm13Rs5jveM9C(bh);
    }
  }

  private registerListeners() {
    let bh = this.__page_injector__
      .get(SDPageCommonService)
      .constructFlowObject(this);

    //append_listeners
  }

  sd_KLFCm13Rs5jveM9C(bh) {
    try {
      bh = this.sd_vzdOu3uosoaXU1Ky(bh);
      //appendnew_next_sd_KLFCm13Rs5jveM9C
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_KLFCm13Rs5jveM9C');
    }
  }

  login(...others) {
    let bh: any = {};
    try {
      bh = this.__page_injector__
        .get(SDPageCommonService)
        .constructFlowObject(this);
      bh.input = {};
      bh.local = {};
      bh = this.sd_2se4JKwhEOVzQzxH(bh);
      //appendnew_next_login
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_I88TQCes8Df2qeFS');
    }
  }

  logout(...others) {
    let bh: any = {};
    try {
      bh = this.__page_injector__
        .get(SDPageCommonService)
        .constructFlowObject(this);
      bh.input = {};
      bh.local = {};
      bh = this.sd_C36wR5knFLQVbNxe(bh);
      //appendnew_next_logout
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_igiAiEXu9deDNU2W');
    }
  }
  //appendnew_flow_loginComponent_start

  sd_vzdOu3uosoaXU1Ky(bh) {
    try {
      bh = this.sd_S4IQ5VHMjPXwGsHC(bh);
      //appendnew_next_sd_vzdOu3uosoaXU1Ky
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_vzdOu3uosoaXU1Ky');
    }
  }

  sd_S4IQ5VHMjPXwGsHC(bh) {
    try {
      const page = this.page;
      console.log('Is Logged In:', bh.system.oauthService.isLoggedIn);

      if (bh.system.oauthService.isLoggedIn) {
        bh.system.router.navigate(['/policy-form']);
      }
      bh = this.sd_FJ9VBfvL4ZKW3TNz(bh);
      //appendnew_next_sd_S4IQ5VHMjPXwGsHC
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_S4IQ5VHMjPXwGsHC');
    }
  }

  sd_FJ9VBfvL4ZKW3TNz(bh) {
    try {
      this.page.Loading = this.page.isLoading;
      this.page.Error = this.page.errorMessage;
      //appendnew_next_sd_FJ9VBfvL4ZKW3TNz
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_FJ9VBfvL4ZKW3TNz');
    }
  }

  sd_2se4JKwhEOVzQzxH(bh) {
    try {
      const page = this.page;
      bh.system.oauthService.login('app/dashboard');
      console.log(bh.system);
      bh = this.sd_0Fw1BXYVeL88RU3n(bh);
      //appendnew_next_sd_2se4JKwhEOVzQzxH
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_2se4JKwhEOVzQzxH');
    }
  }

  sd_0Fw1BXYVeL88RU3n(bh) {
    try {
      const page = this.page;
      bh.system.oauthService.authState().subscribe((state) => {
        console.log('kk', bh.page.authState);

        bh.page.authState = state;
        console.log(this.page.authState);
      });
      //appendnew_next_sd_0Fw1BXYVeL88RU3n
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_0Fw1BXYVeL88RU3n');
    }
  }

  sd_C36wR5knFLQVbNxe(bh) {
    try {
      const page = this.page;
      bh.system.oauthService.logout('login');
      console.log('logout flow:', bh.system.oauthService.isLoggedIn);

      //appendnew_next_sd_C36wR5knFLQVbNxe
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_C36wR5knFLQVbNxe');
    }
  }

  //appendnew_node

  ngOnDestroy() {
    const bh: any = this.__page_injector__
      .get(SDPageCommonService)
      .constructFlowObject(this);
    this.__page_injector__.get(SDPageCommonService).deletePageFromMap(this);
  }

  // error_handler_slot
  private errorHandler(bh, e, src): Promise<any> {
    console.error(e);
    bh.error = e;
    bh.errorSource = src;
    throw e;
  }
  //appendnew_flow_loginComponent_Catch
}
