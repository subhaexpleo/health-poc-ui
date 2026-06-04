// _neu_generated_code__dont_modify_directly_
/*DEFAULT GENERATED TEMPLATE. DO NOT CHANGE CLASS NAME*/
//CORE_REFERENCE_IMPORTS
//append_imports_start

import { Injectable, Injector } from '@angular/core'; //_splitter_
import { MatSnackBar } from '@angular/material/snack-bar'; //_splitter_
import { Router } from '@angular/router'; //_splitter_
import { SDBaseService } from 'app/n-services/SDBaseService'; //_splitter_
import * as sd_5MBeJPmt8Tr6AYn0 from '../sd-services/dashboardServices'; //_splitter_
//append_imports_end

declare const window: any;
declare const cordova: any;

@Injectable({
  providedIn: 'root',
})
export class getDraftApplications {
  public serviceVar_getDraftApplications: any;

  constructor(
    private sd_5MBeJPmt8Tr6AYn0: sd_5MBeJPmt8Tr6AYn0.dashboardServices,
    private sdService: SDBaseService,
    private router: Router,
    private matSnackBar: MatSnackBar,
    private __service_injector__: Injector
  ) {
    this.registerListeners();
  }
  private registerListeners() {
    let bh = this.sdService.__constructDefault({});

    //append_listeners
  }

  //   service flows_getDraftApplications

  async resolve(navigationRoute, navigationRouteState) {
    try {
      var bh: any = this.sdService.__constructDefault({
        navigationRoute,
        navigationRouteState,
        local: {},
      });
      bh = await this.sd_6sWvDvessNAA5Igc(bh);
      //appendnew_next_resolve
      return {};
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_PyJVlRpjBzev5oGR');
    }
  }

  //appendnew_flow_getDraftApplications_start

  async sd_6sWvDvessNAA5Igc(bh) {
    try {
      let promiseArray = [];
      promiseArray.push(this.sd_5MBeJPmt8Tr6AYn0.getdraftPolicy());

      bh.local.results = await Promise.all(promiseArray);
      bh = await this.sd_Onasmq6PTRv8bLcE(bh);
      //appendnew_next_sd_6sWvDvessNAA5Igc
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_6sWvDvessNAA5Igc');
    }
  }

  async sd_Onasmq6PTRv8bLcE(bh) {
    try {
      try {
        bh.getDraftApplications =
          bh.local.results?.[0]?.local?.getDraftApplications || [];

        console.log('Draft Applications Count:', bh.getDraftApplications);
      } catch (error) {
        console.error('Error while mapping draft applications:', error);

        bh.local.getDraftApplications = [];
      }
      bh = await this.sd_0r6cGDbymDu9T08c(bh);
      //appendnew_next_sd_Onasmq6PTRv8bLcE
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_Onasmq6PTRv8bLcE');
    }
  }

  async sd_0r6cGDbymDu9T08c(bh) {
    try {
      this.serviceVar_getDraftApplications = bh.getDraftApplications;
      //appendnew_next_sd_0r6cGDbymDu9T08c
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_0r6cGDbymDu9T08c');
    }
  }

  //appendnew_node

  // error_handler_slot
  private async errorHandler(bh, e, src): Promise<any> {
    console.error(e);
    bh.error = e;
    bh.errorSource = src;
    throw e;
  }
  //appendnew_flow_getDraftApplications_Catch
}
