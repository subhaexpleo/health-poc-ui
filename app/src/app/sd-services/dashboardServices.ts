// _neu_generated_code__dont_modify_directly_
/*DEFAULT GENERATED TEMPLATE. DO NOT CHANGE CLASS NAME*/
//CORE_REFERENCE_IMPORTS
//append_imports_start

import { Injectable, Injector } from '@angular/core'; //_splitter_
import { MatSnackBar } from '@angular/material/snack-bar'; //_splitter_
import { Router } from '@angular/router'; //_splitter_
import { SDBaseService } from 'app/n-services/SDBaseService'; //_splitter_
//append_imports_end

declare const window: any;
declare const cordova: any;

@Injectable({
  providedIn: 'root',
})
export class dashboardServices {
  constructor(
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

  //   service flows_dashboardServices

  async getPolicy(...others) {
    let bh: any = {
      input: {},
      local: {
        premiumDataResult: undefined,
      },
    };
    try {
      bh = this.sdService.__constructDefault(bh);

      bh = await this.sd_qIZ874vh8EhPbr0o(bh);
      //appendnew_next_getPolicy
      return (
        // formatting output variables
        {
          input: {},
          local: {
            premiumDataResult: bh.local.premiumDataResult,
          },
        }
      );
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_F87gDHxEWlNY2aoq');
    }
  }

  async fetchMedicalData(...others) {
    let bh: any = {
      input: {},
      local: {
        dropDownMedicalResult: undefined,
      },
    };
    try {
      bh = this.sdService.__constructDefault(bh);

      bh = await this.sd_SboUd3zyKhUeTLVc(bh);
      //appendnew_next_fetchMedicalData
      return (
        // formatting output variables
        {
          input: {},
          local: {
            dropDownMedicalResult: bh.local.dropDownMedicalResult,
          },
        }
      );
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_kqsTEFMjh7QNLjIx');
    }
  }

  async getdraftPolicy(...others) {
    let bh: any = {
      input: {},
      local: {
        getDraftApplications: undefined,
      },
    };
    try {
      bh = this.sdService.__constructDefault(bh);

      bh = await this.sd_5VMEC2Zo9WqCHOW0(bh);
      //appendnew_next_getdraftPolicy
      return (
        // formatting output variables
        {
          input: {},
          local: {
            getDraftApplications: bh.local.getDraftApplications,
          },
        }
      );
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_RBUIk3ja6u16IqvM');
    }
  }

  async getPolicyByApplicationId(id = 0, ...others) {
    let bh: any = {
      input: {
        id,
      },
      local: {
        policyDataById: undefined,
      },
    };
    try {
      bh = this.sdService.__constructDefault(bh);

      bh = await this.sd_YKRSV3VrS6XCNy6o(bh);
      //appendnew_next_getPolicyByApplicationId
      return (
        // formatting output variables
        {
          input: {},
          local: {
            policyDataById: bh.local.policyDataById,
          },
        }
      );
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_L2fjj0Mgp4oCfaaK');
    }
  }
  //appendnew_flow_dashboardServices_start

  async sd_qIZ874vh8EhPbr0o(bh) {
    try {
      let requestOptions = {
        url: 'http://localhost:8081/api/getPolicy',
        method: 'post',
        responseType: 'json',
        headers: {},
        params: {},
        body: undefined,
      };
      bh.local.premiumDataResult = await this.sdService.nHttpRequest(
        requestOptions
      );
      //appendnew_next_sd_qIZ874vh8EhPbr0o
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_qIZ874vh8EhPbr0o');
    }
  }

  async sd_SboUd3zyKhUeTLVc(bh) {
    try {
      let requestOptions = {
        url: 'http://localhost:8081/api/getMedicalData',
        method: 'post',
        responseType: 'json',
        headers: {},
        params: {},
        body: undefined,
      };
      bh.local.dropDownMedicalResult = await this.sdService.nHttpRequest(
        requestOptions
      );
      //appendnew_next_sd_SboUd3zyKhUeTLVc
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_SboUd3zyKhUeTLVc');
    }
  }

  async sd_5VMEC2Zo9WqCHOW0(bh) {
    try {
      let requestOptions = {
        url: 'http://localhost:8081/api/policy/getDrafts',
        method: 'get',
        responseType: 'json',
        headers: {},
        params: {},
        body: undefined,
      };
      bh.local.getDraftApplications = await this.sdService.nHttpRequest(
        requestOptions
      );
      //appendnew_next_sd_5VMEC2Zo9WqCHOW0
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_5VMEC2Zo9WqCHOW0');
    }
  }

  async sd_YKRSV3VrS6XCNy6o(bh) {
    try {
      // bh.local.policyid =
      //   bh.navigationRoute.params.id;

      if (!bh.input.id || bh.input.id == 0) {
        bh.local.mode = 'create';
      } else {
        bh.local.mode = 'edit';
      }

      // console.log(
      //   "Mode =>",
      //   bh.local.mode
      // );

      // return bh;

      console.log('INPUT  get by id service node =>', bh.input.id);
      bh = await this.sd_nzs91WxXPKD6R8BC(bh);
      //appendnew_next_sd_YKRSV3VrS6XCNy6o
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_YKRSV3VrS6XCNy6o');
    }
  }

  async sd_nzs91WxXPKD6R8BC(bh) {
    try {
      if (
        this.sdService.operators['eq'](
          bh.local.mode,
          'edit',
          undefined,
          undefined
        )
      ) {
        bh = await this.sd_TRCybT9kzWSbNN3x(bh);
      } else if (
        this.sdService.operators['eq'](
          bh.local.mode,
          'create',
          undefined,
          undefined
        )
      ) {
        bh = await this.sd_WuluAS7im9TEWuhf(bh);
      }

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_nzs91WxXPKD6R8BC');
    }
  }

  async sd_TRCybT9kzWSbNN3x(bh) {
    try {
      // console.log("id in get policy", page.selectedApplicationId)

      // console.log("jkhsjkhfsf",policyid)

      bh.local.payload = {
        id: bh.input.id,
      };

      console.log('payload in service', bh.local.payload);
      console.log('mode from dashboard service', bh.local.mode);
      bh = await this.sd_XkvlnPSge7eixGRp(bh);
      //appendnew_next_sd_TRCybT9kzWSbNN3x
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_TRCybT9kzWSbNN3x');
    }
  }

  async sd_XkvlnPSge7eixGRp(bh) {
    try {
      let requestOptions = {
        url: 'http://localhost:8081/api/getPolicyByApplicationId',
        method: 'post',
        responseType: 'json',
        headers: {},
        params: {},
        body: bh.local.payload,
      };
      bh.local.policyDataById = await this.sdService.nHttpRequest(
        requestOptions
      );
      bh = await this.sd_u86YmXRi85UgdbQK(bh);
      //appendnew_next_sd_XkvlnPSge7eixGRp
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_XkvlnPSge7eixGRp');
    }
  }

  async sd_u86YmXRi85UgdbQK(bh) {
    try {
      console.log('API bh from gert policy service =>', bh);

      //appendnew_next_sd_u86YmXRi85UgdbQK
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_u86YmXRi85UgdbQK');
    }
  }

  async sd_WuluAS7im9TEWuhf(bh) {
    try {
      // console.log("test",bh.local.applicationData)
      console.log('mode from dashboard service', bh.local.mode);
      return bh;
      //appendnew_next_sd_WuluAS7im9TEWuhf
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_WuluAS7im9TEWuhf');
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
  //appendnew_flow_dashboardServices_Catch
}
