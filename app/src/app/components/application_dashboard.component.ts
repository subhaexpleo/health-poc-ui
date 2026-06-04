// _neu_generated_code__dont_modify_directly_
/*DEFAULT GENERATED TEMPLATE. DO NOT CHANGE CLASS NAME*/
//CORE_REFERENCE_IMPORTS
//append_imports_start

import { Component, Injector } from '@angular/core'; //_splitter_
import { Router } from '@angular/router'; //_splitter_
import { SDPageCommonService } from 'app/n-services/sd-page-common.service'; //_splitter_
import { SDBaseService } from 'app/n-services/SDBaseService'; //_splitter_
import { NeuServiceInvokerService } from 'app/n-services/service-caller.service'; //_splitter_
import { getDraftApplications } from 'app/resolver/getDraftApplications.resolver'; //_splitter_
//append_imports_end

@Component({
  selector: 'bh-application_dashboard',
  templateUrl: './application_dashboard.template.html',
  providers: [
    //appendnew_element_providers
  ],
})
export class application_dashboardComponent {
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
      this.sd_1RqEHf5zt9Xv9BkV(bh);
    }
  }

  private registerListeners() {
    let bh = this.__page_injector__
      .get(SDPageCommonService)
      .constructFlowObject(this);

    //append_listeners
  }

  sd_1RqEHf5zt9Xv9BkV(bh) {
    try {
      bh = this.sd_4yPbIkdeiNWnjM3J(bh);
      //appendnew_next_sd_1RqEHf5zt9Xv9BkV
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_1RqEHf5zt9Xv9BkV');
    }
  }

  searchApplicationDetails(...others) {
    let bh: any = {};
    try {
      bh = this.__page_injector__
        .get(SDPageCommonService)
        .constructFlowObject(this);
      bh.input = {};
      bh.local = {};
      bh = this.sd_T8QQXoCaS0MCNKGX(bh);
      //appendnew_next_searchApplicationDetails
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_ctLgCXCwoIwWmmtO');
    }
  }

  getdraftPolicy(...others) {
    let bh: any = {};
    try {
      bh = this.__page_injector__
        .get(SDPageCommonService)
        .constructFlowObject(this);
      bh.input = {};
      bh.local = {};
      bh = this.sd_TfRBscQ8zhQrIA4T(bh);
      //appendnew_next_getdraftPolicy
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_ngA6SQxiOsZ1o7dH');
    }
  }

  tableRowClick(id: any = undefined, ...others) {
    let bh: any = {};
    try {
      bh = this.__page_injector__
        .get(SDPageCommonService)
        .constructFlowObject(this);
      bh.input = { id };
      bh.local = {};
      bh = this.sd_A9R5rccCztYyJRWv(bh);
      //appendnew_next_tableRowClick
      return bh.input.id;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_YgobdN5eBpVhM2y8');
    }
  }

  getApplicationById(...others) {
    let bh: any = {};
    try {
      bh = this.__page_injector__
        .get(SDPageCommonService)
        .constructFlowObject(this);
      bh.input = {};
      bh.local = {};
      bh = this.sd_uwDw5HjBAMJRuXTN(bh);
      //appendnew_next_getApplicationById
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_yd6DXU4NMV3nVMe2');
    }
  }
  //appendnew_flow_application_dashboardComponent_start

  sd_4yPbIkdeiNWnjM3J(bh) {
    try {
      const getDraftApplicationsInstance: getDraftApplications =
        this.__page_injector__.get(getDraftApplications);
      bh.getDraftApplications =
        getDraftApplicationsInstance['serviceVar_getDraftApplications'];
      bh = this.sd_NgLW3b9uv33KsRd7(bh);
      //appendnew_next_sd_4yPbIkdeiNWnjM3J
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_4yPbIkdeiNWnjM3J');
    }
  }

  sd_NgLW3b9uv33KsRd7(bh) {
    try {
      const page = this.page;
      console.log('getDraftApplications: ', bh.getDraftApplications);
      page.getDraftApplications = bh.getDraftApplications;
      page.tabledata = page.getDraftApplications;

      console.log('page  darft: ', page.getDraftApplications);

      bh = this.sd_mPLxUR78cXvwxKKU(bh);
      //appendnew_next_sd_NgLW3b9uv33KsRd7
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_NgLW3b9uv33KsRd7');
    }
  }

  sd_mPLxUR78cXvwxKKU(bh) {
    try {
      //appendnew_next_sd_mPLxUR78cXvwxKKU
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_mPLxUR78cXvwxKKU');
    }
  }

  sd_T8QQXoCaS0MCNKGX(bh) {
    try {
      const page = this.page;
      console.log('Application ID =>', page.applicationId);

      bh.local.searchPayload = {
        application_id: page.applicationId || '',
      };

      console.log('Search Payload =>', bh.local.searchPayload);

      bh = this.sd_lIsn2qndyFaKm6zH(bh);
      //appendnew_next_sd_T8QQXoCaS0MCNKGX
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_T8QQXoCaS0MCNKGX');
    }
  }

  async sd_lIsn2qndyFaKm6zH(bh) {
    try {
      let requestOptions = {
        url: 'http://localhost:8081/api/policy/search',
        method: 'post',
        responseType: 'json',
        headers: {},
        params: {},
        body: bh.local.searchPayload,
      };
      bh.local.searchResult = await this.sdService.nHttpRequest(requestOptions);
      bh = this.sd_85QGDntbPCBogUQr(bh);
      //appendnew_next_sd_lIsn2qndyFaKm6zH
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_lIsn2qndyFaKm6zH');
    }
  }

  sd_85QGDntbPCBogUQr(bh) {
    try {
      const page = this.page;
      console.log('search api  Completed');
      //appendnew_next_sd_85QGDntbPCBogUQr
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_85QGDntbPCBogUQr');
    }
  }

  async sd_TfRBscQ8zhQrIA4T(bh) {
    try {
      let requestOptions = {
        url: 'http://localhost:8081/api/policy/getDrafts',
        method: 'get',
        responseType: 'json',
        headers: {},
        params: {},
        body: undefined,
      };
      bh.local.draftApplications = await this.sdService.nHttpRequest(
        requestOptions
      );
      bh = this.sd_hMzPDW6iaPMpZd4s(bh);
      //appendnew_next_sd_TfRBscQ8zhQrIA4T
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_TfRBscQ8zhQrIA4T');
    }
  }

  sd_hMzPDW6iaPMpZd4s(bh) {
    try {
      const page = this.page;
      console.log('Draft Applications =>', bh.local.draftApplications);
      page.draftApplications = bh.local.result;

      console.log('Draft bh =>', bh);

      return bh;
      //appendnew_next_sd_hMzPDW6iaPMpZd4s
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_hMzPDW6iaPMpZd4s');
    }
  }

  sd_A9R5rccCztYyJRWv(bh) {
    try {
      const page = this.page; // bh.local.selectedRow = page.getDraftApplications;

      // console.log("bhfrom table",bh.input.id);
      bh.local.policyid = bh.input.id;
      // page.selectedApplicationId = bh.input.id;

      console.log('slectct id', bh.local.policyid);

      bh = this.sd_UCMADM6T9Tr7xsCw(bh);
      //appendnew_next_sd_A9R5rccCztYyJRWv
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_A9R5rccCztYyJRWv');
    }
  }

  async sd_UCMADM6T9Tr7xsCw(bh) {
    try {
      const { paramObj: qprm, path: path } =
        this.sdService.getPathAndQParamsObj('/app/policy-form/:policyid');
      bh.local.result = await this.__page_injector__
        .get(Router)
        .navigate(
          [
            this.sdService.formatPathWithParams(path, {
              policyid: bh.local.policyid,
            }),
          ],
          {
            queryParams: Object.assign(qprm, ''),
          }
        );
      bh = this.sd_SdDfCJwMDlp8ri7Q(bh);
      //appendnew_next_sd_UCMADM6T9Tr7xsCw
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_UCMADM6T9Tr7xsCw');
    }
  }

  sd_SdDfCJwMDlp8ri7Q(bh) {
    try {
      const page = this.page; // console.log("afternagigate",bh.local.policyid);

      //appendnew_next_sd_SdDfCJwMDlp8ri7Q
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_SdDfCJwMDlp8ri7Q');
    }
  }

  async sd_uwDw5HjBAMJRuXTN(bh) {
    try {
      let requestOptions = {
        url: 'http://localhost:8081/api/getApplicationById',
        method: 'get',
        responseType: 'json',
        headers: {},
        params: {},
        body: undefined,
      };
      bh.local.applicationData = await this.sdService.nHttpRequest(
        requestOptions
      );
      bh = this.sd_Z2kKvtsr8jUlJwq8(bh);
      //appendnew_next_sd_uwDw5HjBAMJRuXTN
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_uwDw5HjBAMJRuXTN');
    }
  }

  sd_Z2kKvtsr8jUlJwq8(bh) {
    try {
      const page = this.page;
      console.log('Draft applicationData =>', bh.local.applicationData);
      page.applicationData = bh.local.result;
      console.log('Draft applicationData =>', page.applicationData);
      console.log('Draft bh =>', bh);

      return bh;
      //appendnew_next_sd_Z2kKvtsr8jUlJwq8
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_Z2kKvtsr8jUlJwq8');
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
  //appendnew_flow_application_dashboardComponent_Catch
}
