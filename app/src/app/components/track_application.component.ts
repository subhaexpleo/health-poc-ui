// _neu_generated_code__dont_modify_directly_
/*DEFAULT GENERATED TEMPLATE. DO NOT CHANGE CLASS NAME*/
//CORE_REFERENCE_IMPORTS
//append_imports_start

import { Component, Injector } from '@angular/core'; //_splitter_
import { FormBuilder } from '@angular/forms'; //_splitter_
import { SDPageCommonService } from 'app/n-services/sd-page-common.service'; //_splitter_
import { SDBaseService } from 'app/n-services/SDBaseService'; //_splitter_
import { NeuServiceInvokerService } from 'app/n-services/service-caller.service'; //_splitter_
//append_imports_end

@Component({
  selector: 'bh-track_application',
  templateUrl: './track_application.template.html',
  providers: [
    //appendnew_element_providers
  ],
})
export class track_applicationComponent {
  page: any = { dep: {} };
  constructor(
    private __page_injector__: Injector,
    private sdService: SDBaseService,
    public __serviceInvoker__: NeuServiceInvokerService
  ) {
    this.__page_injector__.get(SDPageCommonService).addPageDefaults(this.page);
    this.registerListeners();
    this.page.dep.FormBuilder = this.__page_injector__.get(FormBuilder); //FormBuilder
    //appendnew_element_inject
  }

  ngOnInit() {
    const bh: any = this.__page_injector__
      .get(SDPageCommonService)
      .constructFlowObject(this);
    {
      this.sd_G99TjQY1FjLPQ9eg(bh);
    }
  }

  private registerListeners() {
    let bh = this.__page_injector__
      .get(SDPageCommonService)
      .constructFlowObject(this);

    //append_listeners
  }

  sd_G99TjQY1FjLPQ9eg(bh) {
    try {
      bh = this.sd_mqsFlP6A7ymKGuGm(bh);
      //appendnew_next_sd_G99TjQY1FjLPQ9eg
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_G99TjQY1FjLPQ9eg');
    }
  }

  searchPolicy(...others) {
    let bh: any = {};
    try {
      bh = this.__page_injector__
        .get(SDPageCommonService)
        .constructFlowObject(this);
      bh.input = {};
      bh.local = {};
      bh = this.sd_q9a7ckWtUmJey6Cr(bh);
      //appendnew_next_searchPolicy
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_Wc3vInnVlMfo3ayA');
    }
  }
  //appendnew_flow_track_applicationComponent_start

  sd_mqsFlP6A7ymKGuGm(bh) {
    try {
      //appendnew_next_sd_mqsFlP6A7ymKGuGm
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_mqsFlP6A7ymKGuGm');
    }
  }

  sd_q9a7ckWtUmJey6Cr(bh) {
    try {
      const page = this.page;
      console.log('Application ID =>', page.applicationId);

      bh.local.searchPayload = {
        application_id: page.applicationId || '',
      };

      console.log('Search Payload =>', bh.local.searchPayload);

      bh = this.sd_LvfwARGUgBlalXR7(bh);
      //appendnew_next_sd_q9a7ckWtUmJey6Cr
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_q9a7ckWtUmJey6Cr');
    }
  }

  async sd_LvfwARGUgBlalXR7(bh) {
    try {
      let requestOptions = {
        url: 'http://localhost:8081/api/policy/search',
        method: 'post',
        responseType: 'json',
        headers: {},
        params: {},
        body: bh.local.searchPayload,
      };
      bh.local.policySearchDataResult = await this.sdService.nHttpRequest(
        requestOptions
      );
      bh = this.sd_TtOWA8u75lieDsB6(bh);
      //appendnew_next_sd_LvfwARGUgBlalXR7
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_LvfwARGUgBlalXR7');
    }
  }

  sd_TtOWA8u75lieDsB6(bh) {
    try {
      const page = this.page;

      page.policySearchDataResult = bh.local.policySearchDataResult;

      console.log('searchdata', page.policySearchDataResult);
      console.log('search api  Completed');
      page.applicationId = '';
      //appendnew_next_sd_TtOWA8u75lieDsB6
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_TtOWA8u75lieDsB6');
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
  //appendnew_flow_track_applicationComponent_Catch
}
