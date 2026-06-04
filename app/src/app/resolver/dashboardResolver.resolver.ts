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
export class dashboardResolver {
  public serviceVar_dropdownMedicalData: any;
  public serviceVar_planTypeData: any;
  public serviceVar_policyTermData: any;
  public serviceVar_premiumRecords: any;
  public serviceVar_policyDataById: any;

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

  //   service flows_dashboardResolver

  async resolve(navigationRoute, navigationRouteState) {
    try {
      var bh: any = this.sdService.__constructDefault({
        navigationRoute,
        navigationRouteState,
        local: {},
      });
      bh = await this.sd_emaKwWgX9KjnfFk9(bh);
      //appendnew_next_resolve
      return {};
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_lspoevOHT5UFUlHj');
    }
  }

  //appendnew_flow_dashboardResolver_start

  async sd_emaKwWgX9KjnfFk9(bh) {
    try {
      bh.local.policyid = bh.navigationRoute.params.policyid;

      console.log('ID resolve =>', bh.local.policyid);

      console.log('Resolve Output  dhds => ', bh);

      bh = await this.sd_qprHIn9eqQdf7KFQ(bh);
      //appendnew_next_sd_emaKwWgX9KjnfFk9
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_emaKwWgX9KjnfFk9');
    }
  }

  async sd_qprHIn9eqQdf7KFQ(bh) {
    try {
      let outputVariables =
        await this.sd_5MBeJPmt8Tr6AYn0.getPolicyByApplicationId(
          bh.local.policyid
        );

      bh = await this.sd_jGCj1rWjkOoisO3y(bh);
      //appendnew_next_sd_qprHIn9eqQdf7KFQ
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_qprHIn9eqQdf7KFQ');
    }
  }

  async sd_jGCj1rWjkOoisO3y(bh) {
    try {
      let promiseArray = [];
      promiseArray.push(this.sd_5MBeJPmt8Tr6AYn0.fetchMedicalData());
      promiseArray.push(
        this.sd_5MBeJPmt8Tr6AYn0.getPolicyByApplicationId(bh.local.policyid)
      );
      promiseArray.push(this.sd_5MBeJPmt8Tr6AYn0.getPolicy());

      bh.local.results = await Promise.all(promiseArray);
      bh = await this.sd_kqCT4EaN66DKUJOr(bh);
      //appendnew_next_sd_jGCj1rWjkOoisO3y
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_jGCj1rWjkOoisO3y');
    }
  }

  async sd_kqCT4EaN66DKUJOr(bh) {
    try {
      console.log(' :::::::::: Result :::::::::: ', bh);

      try {
        // console.log(' :::::::::: Result :::::::::: ', bh.local.results);

        //  bh.dropdownData
        try {
          if (
            bh.local.results[0] &&
            bh.local.results[0].local &&
            bh.local.results[0].local.dropDownMedicalResult
          ) {
            bh.dropdownMedicalData =
              bh.local.results[0].local.dropDownMedicalResult.payload.records.map(
                (item) => {
                  return {
                    ...item,
                    medical_status: false,
                  };
                }
              );
          } else {
            throw new Error('Data for dropdownData is missing or invalid');
          }
        } catch (error) {
          console.error('Error processing bh.dropdownData:', error);
        }

        if (
          bh.local.results[2] &&
          bh.local.results[2].local &&
          bh.local.results[2].local.premiumDataResult
        ) {
          const premiumRecords =
            bh.local.results[2].local.premiumDataResult.payload.records;

          bh.premiumRecords = premiumRecords;

          // Unique Policy Terms
          bh.policyTermData = [
            ...new Set(premiumRecords.map((item) => item.policy_term)),
          ];

          // Unique Plan Types
          bh.planTypeData = [
            ...new Set(premiumRecords.map((item) => item.plan_type)),
          ];

          // console.log('Policy Terms =>', bh.policyTermData);

          // console.log('Plan Types =>', bh.planTypeData);
          // console.log('All Data =>',bh.premiumRecords);
        }
        // policyDataById
        try {
          if (
            bh.local.results[1] &&
            bh.local.results[1].local &&
            bh.local.results[1].local.policyDataById
          ) {
            bh.policyDataById =
              bh.local.results[1].local.policyDataById[0] || {};

            console.log('Policy Data By Id =>', bh.policyDataById);
          } else {
            // throw new Error(
            //   'Data for policyDataById is missing or invalid'
            // );
          }
        } catch (error) {
          console.error('Error processing bh.policyDataById:', error);

          bh.policyDataById = {};
        }
      } catch (error) {
        console.error('Error processing result data:', error);
      }

      console.log('bh from dashboard', bh);

      bh = await this.sd_ZAPQiU8DZIUG0xkH(bh);
      //appendnew_next_sd_kqCT4EaN66DKUJOr
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_kqCT4EaN66DKUJOr');
    }
  }

  async sd_ZAPQiU8DZIUG0xkH(bh) {
    try {
      console.log('jsdfjsdkf bh in data  flow ', bh);
      bh = await this.sd_wK0UeAL4RQQdQlg6(bh);
      //appendnew_next_sd_ZAPQiU8DZIUG0xkH
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_ZAPQiU8DZIUG0xkH');
    }
  }

  async sd_wK0UeAL4RQQdQlg6(bh) {
    try {
      this.serviceVar_dropdownMedicalData = bh.dropdownMedicalData;
      this.serviceVar_planTypeData = bh.planTypeData;
      this.serviceVar_policyTermData = bh.policyTermData;
      this.serviceVar_premiumRecords = bh.premiumRecords;
      this.serviceVar_policyDataById = bh.policyDataById;
      //appendnew_next_sd_wK0UeAL4RQQdQlg6
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_wK0UeAL4RQQdQlg6');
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
  //appendnew_flow_dashboardResolver_Catch
}
