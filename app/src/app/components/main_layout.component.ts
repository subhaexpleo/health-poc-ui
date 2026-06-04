// _neu_generated_code__dont_modify_directly_
/*DEFAULT GENERATED TEMPLATE. DO NOT CHANGE CLASS NAME*/
//CORE_REFERENCE_IMPORTS
//append_imports_start

import { Component, Injector } from '@angular/core'; //_splitter_
import { SDPageCommonService } from 'app/n-services/sd-page-common.service'; //_splitter_
import { SDBaseService } from 'app/n-services/SDBaseService'; //_splitter_
import { NeuServiceInvokerService } from 'app/n-services/service-caller.service'; //_splitter_
//append_imports_end

@Component({
  selector: 'bh-main_layout',
  templateUrl: './main_layout.template.html',
  providers: [
    //appendnew_element_providers
  ],
})
export class main_layoutComponent {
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
      this.sd_UKauUALATmRWPDmU(bh);
    }
  }

  private registerListeners() {
    let bh = this.__page_injector__
      .get(SDPageCommonService)
      .constructFlowObject(this);

    //append_listeners
  }

  sd_UKauUALATmRWPDmU(bh) {
    try {
      bh = this.sd_vBYzQD4T2T6zhng4(bh);
      //appendnew_next_sd_UKauUALATmRWPDmU
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_UKauUALATmRWPDmU');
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
      bh = this.sd_3S6onoQzwHcmYWrI(bh);
      //appendnew_next_logout
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_JSGm5gVoKZaj2oL1');
    }
  }
  //appendnew_flow_main_layoutComponent_start

  sd_vBYzQD4T2T6zhng4(bh) {
    try {
      //appendnew_next_sd_vBYzQD4T2T6zhng4
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_vBYzQD4T2T6zhng4');
    }
  }

  sd_3S6onoQzwHcmYWrI(bh) {
    try {
      const page = this.page;
      bh.system.oauthService.logout('login');
      //appendnew_next_sd_3S6onoQzwHcmYWrI
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_3S6onoQzwHcmYWrI');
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
  //appendnew_flow_main_layoutComponent_Catch
}
