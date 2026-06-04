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
  selector: 'bh-dashboard',
  templateUrl: './dashboard.template.html',
  providers: [
    //appendnew_element_providers
  ],
})
export class dashboardComponent {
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
      this.sd_U38jxX8x1M3SsStE(bh);
    }
  }

  private registerListeners() {
    let bh = this.__page_injector__
      .get(SDPageCommonService)
      .constructFlowObject(this);

    //append_listeners
  }

  sd_U38jxX8x1M3SsStE(bh) {
    try {
      bh = this.sd_OTshL8UnPc4W2X5o(bh);
      //appendnew_next_sd_U38jxX8x1M3SsStE
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_U38jxX8x1M3SsStE');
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
      bh = this.sd_jd46UNJFHGO9uUIN(bh);
      //appendnew_next_logout
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_k9XDA4no4w1rnSep');
    }
  }
  //appendnew_flow_dashboardComponent_start

  sd_OTshL8UnPc4W2X5o(bh) {
    try {
      //appendnew_next_sd_OTshL8UnPc4W2X5o
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_OTshL8UnPc4W2X5o');
    }
  }

  sd_jd46UNJFHGO9uUIN(bh) {
    try {
      const page = this.page;
      bh.system.oauthService.logout('login');
      //appendnew_next_sd_jd46UNJFHGO9uUIN
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_jd46UNJFHGO9uUIN');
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
  //appendnew_flow_dashboardComponent_Catch
}
