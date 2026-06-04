// _neu_generated_code__dont_modify_directly_
/*DEFAULT GENERATED TEMPLATE. DO NOT CHANGE CLASS NAME*/
//CORE_REFERENCE_IMPORTS
//append_imports_start

import { Component, Injector } from '@angular/core'; //_splitter_
import { FormBuilder } from '@angular/forms'; //_splitter_
import { MatSnackBar } from '@angular/material/snack-bar'; //_splitter_
import { Router } from '@angular/router'; //_splitter_
import { SDPageCommonService } from 'app/n-services/sd-page-common.service'; //_splitter_
import { SDBaseService } from 'app/n-services/SDBaseService'; //_splitter_
import { NeuServiceInvokerService } from 'app/n-services/service-caller.service'; //_splitter_
import { dashboardResolver } from 'app/resolver/dashboardResolver.resolver'; //_splitter_
//append_imports_end

@Component({
  selector: 'bh-plicy_form',
  templateUrl: './plicy_form.template.html',
  providers: [
    //appendnew_element_providers
  ],
})
export class plicy_formComponent {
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
      this.sd_e55aCjFhhTB7StiP(bh);
    }
  }

  private registerListeners() {
    let bh = this.__page_injector__
      .get(SDPageCommonService)
      .constructFlowObject(this);

    //append_listeners
  }

  sd_e55aCjFhhTB7StiP(bh) {
    try {
      bh = this.sd_ubCWKU0RBdLzax2w(bh);
      //appendnew_next_sd_e55aCjFhhTB7StiP
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_e55aCjFhhTB7StiP');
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
      bh = this.sd_L1nWSRk90wghe596(bh);
      //appendnew_next_logout
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_dPlqfPrPUiQEdCe5');
    }
  }

  calculateBaseandDiscount(
    selectedPolicyTerm = '',
    selectedPlanType = '',
    dob = '',
    ...others
  ) {
    let bh: any = {};
    try {
      bh = this.__page_injector__
        .get(SDPageCommonService)
        .constructFlowObject(this);
      bh.input = { selectedPolicyTerm, selectedPlanType, dob };
      bh.local = {};
      bh = this.sd_q924lFxn1IzAVjQn(bh);
      //appendnew_next_calculateBaseandDiscount
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_DmkKFQ00Mklokfh3');
    }
  }

  submitPolicy(...others) {
    let bh: any = {};
    try {
      bh = this.__page_injector__
        .get(SDPageCommonService)
        .constructFlowObject(this);
      bh.input = {};
      bh.local = {};
      bh = this.sd_EM21w2vIuQ8IS6Vg(bh);
      //appendnew_next_submitPolicy
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_r8NeOUQFwrwFcln6');
    }
  }

  draftPolicy(...others) {
    let bh: any = {};
    try {
      bh = this.__page_injector__
        .get(SDPageCommonService)
        .constructFlowObject(this);
      bh.input = {};
      bh.local = {};
      bh = this.sd_GRtVoch1r7GZv5i5(bh);
      //appendnew_next_draftPolicy
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_Pfug2yaaR57g7Y9o');
    }
  }

  validateEmail(...others) {
    let bh: any = {};
    try {
      bh = this.__page_injector__
        .get(SDPageCommonService)
        .constructFlowObject(this);
      bh.input = {};
      bh.local = {};
      bh = this.sd_VTXV9ceYX0fC0UiH(bh);
      //appendnew_next_validateEmail
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_GNMrySPviSOOqvJP');
    }
  }

  validateMobile(...others) {
    let bh: any = {};
    try {
      bh = this.__page_injector__
        .get(SDPageCommonService)
        .constructFlowObject(this);
      bh.input = {};
      bh.local = {};
      bh = this.sd_AmOR8P86OH45o7Wv(bh);
      //appendnew_next_validateMobile
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_AL01CAjNEB8Vk2xO');
    }
  }

  validateDob(...others) {
    let bh: any = {};
    try {
      bh = this.__page_injector__
        .get(SDPageCommonService)
        .constructFlowObject(this);
      bh.input = {};
      bh.local = {};
      bh = this.sd_JN0aABfJhKzQdWH3(bh);
      //appendnew_next_validateDob
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_6bsRK9iOnX5Mf392');
    }
  }

  onMedicalToggleChange(...others) {
    let bh: any = {};
    try {
      bh = this.__page_injector__
        .get(SDPageCommonService)
        .constructFlowObject(this);
      bh.input = {};
      bh.local = {};
      bh = this.sd_S7he6guq8LFGT1rC(bh);
      //appendnew_next_onMedicalToggleChange
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_bQXXN4DO8qVcievO');
    }
  }
  //appendnew_flow_plicy_formComponent_start

  sd_ubCWKU0RBdLzax2w(bh) {
    try {
      const dashboardResolverInstance: dashboardResolver =
        this.__page_injector__.get(dashboardResolver);
      bh.local.dropDownMedicalData =
        dashboardResolverInstance['serviceVar_dropdownMedicalData'];
      bh.local.policyTermData =
        dashboardResolverInstance['serviceVar_policyTermData'];
      bh.local.planTypeData =
        dashboardResolverInstance['serviceVar_planTypeData'];
      bh.local.premiumRecords =
        dashboardResolverInstance['serviceVar_premiumRecords'];
      bh.local.policyDataById =
        dashboardResolverInstance['serviceVar_policyDataById'];
      bh = this.sd_yz4hEWNvr9UuHXDl(bh);
      //appendnew_next_sd_ubCWKU0RBdLzax2w
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_ubCWKU0RBdLzax2w');
    }
  }

  sd_yz4hEWNvr9UuHXDl(bh) {
    try {
      const page = this.page; // console.log(":::::::::::new:::::::::::",bh)
      // console.log("Latest two : ", bh.local.planTypeData);
      // console.log("all data: ", bh.local.premiumRecords);
      page.dropDownMedicalData = bh.local.dropDownMedicalData;

      page.policyTermData = bh.local.policyTermData;
      page.planTypeData = bh.local.planTypeData;
      page.premiumRecords = bh.local.premiumRecords;

      // console.log("medical",page.dropDownMedicalData);

      // page.fullname = "";
      // bh.page.description = "";

      // bh.page.categories = [];
      // bh.page.priorities = [];
      // bh.page.assignmentGroups = [];

      // page.selectedPlanType = "";
      // page.selectedPolicyTerm = "";
      // page.basePremium = "";

      // bh.page.requesterName = "";
      // bh.page.requesterEmail = "";

      // bh.page.message = "";
      // bh.page.errorMessage = "";

      console.log(
        'from  policy init medical data',
        bh.local.dropDownMedicalData
      );
      bh = this.sd_wpePlhVZuOtbTFHr(bh);
      //appendnew_next_sd_yz4hEWNvr9UuHXDl
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_yz4hEWNvr9UuHXDl');
    }
  }

  sd_wpePlhVZuOtbTFHr(bh) {
    try {
      const page = this.page;
      try {
        if (bh.local.policyDataById) {
          page.id = bh.local.policyDataById.id || null;
          page.application_id = bh.local.policyDataById.application_id;
          page.fullname = bh.local.policyDataById.fullname || '';
          page.gender = bh.local.policyDataById.gender || '';
          page.email = bh.local.policyDataById.email || '';
          page.mobile = bh.local.policyDataById.mobile || '';
          page.address = bh.local.policyDataById.address || '';

          page.age = bh.local.policyDataById.age || '';

          page.basePremium = bh.local.policyDataById.base_premium || '';
          page.discountPercent =
            bh.local.policyDataById.discount_percentage || '';
          page.finalPremium = bh.local.policyDataById.final_premium || '';

          page.selectedPolicyTerm = bh.local.policyDataById.policy || '';
          page.selectedPlanType = bh.local.policyDataById.plan_type || '';

          page.dob = bh.local.policyDataById.dob || '';

          page.dropDownMedicalData =
            bh.local.policyDataById.medical_declaration || [];

          console.log('Policy Form Data =>', bh.local.policyDataById);
          // console.log("DB Gender =>", bh.policyDataById.gender);
          // console.log("Page Gender =>", page.gender);
          // page.gender = "male";

          console.log(page.gender);
        } else {
          console.log('new policy form');
        }
      } catch (error) {
        console.error('Error populating policy form', error);
      }

      // console.log("route id from on init: ", bh.navigationRoute.params.policyid);
      bh = this.sd_oiq6Mqjx1HfubFbz(bh);
      //appendnew_next_sd_wpePlhVZuOtbTFHr
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_wpePlhVZuOtbTFHr');
    }
  }

  sd_oiq6Mqjx1HfubFbz(bh) {
    try {
      //appendnew_next_sd_oiq6Mqjx1HfubFbz
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_oiq6Mqjx1HfubFbz');
    }
  }

  sd_L1nWSRk90wghe596(bh) {
    try {
      const page = this.page;
      bh.system.oauthService.logout('login');
      //appendnew_next_sd_L1nWSRk90wghe596
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_L1nWSRk90wghe596');
    }
  }

  sd_q924lFxn1IzAVjQn(bh) {
    try {
      const dashboardResolverInstance: dashboardResolver =
        this.__page_injector__.get(dashboardResolver);
      bh.local.premiumRecords =
        dashboardResolverInstance['serviceVar_premiumRecords'];
      bh = this.sd_HMBCk1BvzKYqIP08(bh);
      //appendnew_next_sd_q924lFxn1IzAVjQn
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_q924lFxn1IzAVjQn');
    }
  }

  sd_HMBCk1BvzKYqIP08(bh) {
    try {
      const page = this.page;
      try {
        if (!page.selectedPolicyTerm || !page.selectedPlanType) {
          console.log('Waiting for both selections');
          return bh;
        }
        console.log('Policy =>', page.selectedPolicyTerm);
        console.log('Plan =>', page.selectedPlanType);
        console.log('Plan =>', page.fullname);
        console.log('dob =>', page.dob);

        const selectedRecord = page.premiumRecords?.find((record) => {
          return (
            record.policy_term === page.selectedPolicyTerm &&
            record.plan_type === page.selectedPlanType
          );
        });
        console.log('Selected Record =>', selectedRecord);
        if (selectedRecord) {
          bh.basePremium = selectedRecord.base_premium;
          bh.discountPercent = selectedRecord.discount_percent;
          page.basePremium = selectedRecord.base_premium;
          page.discountPercent = selectedRecord.discount_percent;
        }
        if (!page.dob) {
          console.log('DOB is missing');
          return bh;
        }
        const dob = new Date(page.dob);
        const today = new Date();
        let age = today.getFullYear() - dob.getFullYear();

        const monthDifference = today.getMonth() - dob.getMonth();

        if (
          monthDifference < 0 ||
          (monthDifference === 0 && today.getDate() < dob.getDate())
        ) {
          age--;
        }
        page.age = age;

        const totalPremium = page.age * Number(bh.basePremium);
        const discountAmount =
          (totalPremium * Number(bh.discountPercent)) / 100;
        page.finalPremium = totalPremium + discountAmount;

        console.log('Base Premium =>', bh.basePremium);
        console.log('Discount =>', bh.discountPercent);
        console.log('age  =>', page.age);
        console.log('final premium =>', page.finalPremium);
      } catch (error) {
        console.error('ERROR =>', error);
      }
      return bh;
      //appendnew_next_sd_HMBCk1BvzKYqIP08
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_HMBCk1BvzKYqIP08');
    }
  }

  sd_EM21w2vIuQ8IS6Vg(bh) {
    try {
      const page = this.page;
      page.emailError = '';
      page.mobileError = '';
      page.ageError = '';

      const today = new Date();
      const dob = new Date(page.dob);
      let age = today.getFullYear() - dob.getFullYear();

      const monthDifference = today.getMonth() - dob.getMonth();

      if (
        monthDifference < 0 ||
        (monthDifference === 0 && today.getDate() < dob.getDate())
      ) {
        age--;
      }

      page.age = age;

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      const mobilePattern = /^[0-9]{10}$/;

      if (!emailPattern.test(page.email || '')) {
        page.emailError = 'Enter a valid email';
      }

      if (!mobilePattern.test(page.mobile || '')) {
        page.mobileError = 'Enter a valid 10 digit mobile number';
      }

      if (page.age < 18 || page.age > 65) {
        page.ageError = 'Age must be between 18 and 65';
      }

      if (page.emailError || page.mobileError || page.ageError) {
        return bh;
      }

      bh = this.sd_qEhbHsHmoYuJBbiG(bh);
      //appendnew_next_sd_EM21w2vIuQ8IS6Vg
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_EM21w2vIuQ8IS6Vg');
    }
  }

  sd_qEhbHsHmoYuJBbiG(bh) {
    try {
      const page = this.page;
      // page.isEditMode=page.id?true:false;
      //edit mode
      if (page.id) {
        bh.local.apiUrl = 'http://localhost:8081/api/policy/update';
      } else {
        bh.local.apiUrl = 'http://localhost:8081/api/policy/submit';
      }

      // if(page.id){
      //     bh.local.apiUrl = 'neutrinos.azurecr.io/neutrinos_console_job_health-poc-api_health-poc_88662-api/health-poc-api-d6aa35fc-e8ca-41af-9e3e-cb6679b89c71:1/policy/update';
      // } else {
      //     bh.local.apiUrl = 'neutrinos.azurecr.io/neutrinos_console_job_health-poc-api_health-poc_88662-api/health-poc-api-d6aa35fc-e8ca-41af-9e3e-cb6679b89c71:1/policy/submit';
      // };

      console.log('sdfgdsfg id', page.id);
      console.log('url', bh.local.apiUrl);
      bh = this.sd_h5VGGMuH6YHvY7Pb(bh);
      //appendnew_next_sd_qEhbHsHmoYuJBbiG
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_qEhbHsHmoYuJBbiG');
    }
  }

  sd_h5VGGMuH6YHvY7Pb(bh) {
    try {
      const page = this.page;
      if (!page.dob) {
        console.log('DOB is missing');

        return bh;
      }

      const dob = new Date(page.dob);

      if (isNaN(dob.getTime())) {
        console.log('Invalid DOB');

        return bh;
      }

      const today = new Date();

      let age = today.getFullYear() - dob.getFullYear();

      const monthDifference = today.getMonth() - dob.getMonth();

      if (
        monthDifference < 0 ||
        (monthDifference === 0 && today.getDate() < dob.getDate())
      ) {
        age--;
      }

      page.age = age;

      // PostgreSQL Format YYYY-MM-DD

      const year = dob.getFullYear();

      const month = String(dob.getMonth() + 1).padStart(2, '0');

      const day = String(dob.getDate()).padStart(2, '0');

      page.formattedDob = `${year}-${month}-${day}`;

      bh.local.policyPayload = {
        //  application_id:
        //   `APP-${Date.now()}`,

        id: page.id,
        ticket_type: 'create policy',
        application_id: page.application_id,
        fullname: page.fullname || '',
        dob: page.formattedDob || '',
        gender: page.gender || '',
        email: page.email || '',
        age: page.age || '',
        mobile: page.mobile || '',
        address: page.address || '',
        base_premium: page.basePremium || '',
        discount_percentage: page.discountPercent || '',
        final_premium: page.finalPremium || '',
        medical_declaration: page.dropDownMedicalData,
        policy: page.selectedPolicyTerm,
        plan_type: page.selectedPlanType,
        // status:"submitted"
      };

      console.log('from submit api', bh.local.policyPayload);

      bh = this.sd_eeEhLfNM4wFjXfQR(bh);
      //appendnew_next_sd_h5VGGMuH6YHvY7Pb
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_h5VGGMuH6YHvY7Pb');
    }
  }

  async sd_eeEhLfNM4wFjXfQR(bh) {
    try {
      let requestOptions = {
        url: bh.local.apiUrl,
        method: 'post',
        responseType: 'json',
        headers: {},
        params: {},
        body: bh.local.policyPayload,
      };
      bh.local.submitResponse = await this.sdService.nHttpRequest(
        requestOptions
      );
      bh = this.sd_s6GjrE6Lm7QoOca5(bh);
      //appendnew_next_sd_eeEhLfNM4wFjXfQR
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_eeEhLfNM4wFjXfQR');
    }
  }

  sd_s6GjrE6Lm7QoOca5(bh) {
    try {
      const page = this.page;
      console.log('Resetting Form Fields');

      // Basic Fields

      if (page.policyForm) {
        page.policyForm.reset();
      }

      page.fullname = null;

      page.dob = null;

      page.formattedDob = null;

      page.gender = null;

      page.age = null;

      page.mobile = null;

      page.email = null;

      page.address = null;
      page.dob = null;

      // Policy Fields

      page.selectedPolicyTerm = null;

      page.selectedPlanType = null;

      // Premium Fields

      page.basePremium = null;

      page.discountPercent = null;
      page.final_premium = null;

      // Reset Medical Declaration

      if (bh.dropDownMedicalData) {
        bh.dropDownMedicalData = bh.dropDownMedicalData.map((item) => {
          return {
            ...item,

            status: false,
          };
        });
      }

      console.log('Form Reset Completed');

      bh = this.sd_t4eOF8KiolOPIEoQ(bh);
      //appendnew_next_sd_s6GjrE6Lm7QoOca5
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_s6GjrE6Lm7QoOca5');
    }
  }

  sd_t4eOF8KiolOPIEoQ(bh) {
    try {
      this.__page_injector__.get(MatSnackBar).open('Policy submited', '', {
        duration: 4000,
        direction: 'ltr',
        horizontalPosition: 'center',
        verticalPosition: 'bottom',
      });
      bh = this.sd_oHQlKXL5FWiamd78(bh);
      //appendnew_next_sd_t4eOF8KiolOPIEoQ
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_t4eOF8KiolOPIEoQ');
    }
  }

  async sd_oHQlKXL5FWiamd78(bh) {
    try {
      const { paramObj: qprm, path: path } =
        this.sdService.getPathAndQParamsObj('/app/dashboard');
      await this.__page_injector__
        .get(Router)
        .navigate([this.sdService.formatPathWithParams(path, undefined)], {
          queryParams: Object.assign(qprm, ''),
        });
      //appendnew_next_sd_oHQlKXL5FWiamd78
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_oHQlKXL5FWiamd78');
    }
  }

  sd_GRtVoch1r7GZv5i5(bh) {
    try {
      const page = this.page;
      page.emailError = '';
      page.mobileError = '';
      page.ageError = '';

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      const mobilePattern = /^[0-9]{10}$/;

      if (!emailPattern.test(page.email || '')) {
        page.emailError = 'Enter a valid email';
      }

      if (!mobilePattern.test(page.mobile || '')) {
        page.mobileError = 'Enter a valid 10 digit mobile number';
      }

      if (page.age < 18 || page.age > 65) {
        page.ageError = 'Age must be between 18 and 65';
      }

      if (page.emailError || page.mobileError || page.ageError) {
        return bh;
      }

      bh = this.sd_BaASGRSUhzcJ1XO7(bh);
      //appendnew_next_sd_GRtVoch1r7GZv5i5
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_GRtVoch1r7GZv5i5');
    }
  }

  sd_BaASGRSUhzcJ1XO7(bh) {
    try {
      const page = this.page;
      if (!page.dob) {
        console.log('DOB is missing');

        return bh;
      }

      const dob = new Date(page.dob);

      if (isNaN(dob.getTime())) {
        console.log('Invalid DOB');

        return bh;
      }

      const today = new Date();

      let age = today.getFullYear() - dob.getFullYear();

      const monthDifference = today.getMonth() - dob.getMonth();

      if (
        monthDifference < 0 ||
        (monthDifference === 0 && today.getDate() < dob.getDate())
      ) {
        age--;
      }

      page.age = age;

      // PostgreSQL Format YYYY-MM-DD

      const year = dob.getFullYear();

      const month = String(dob.getMonth() + 1).padStart(2, '0');

      const day = String(dob.getDate()).padStart(2, '0');

      page.formattedDob = `${year}-${month}-${day}`;

      bh.local.policyPayload = {
        //  application_id:
        //   `APP-${Date.now()}`,
        fullname: page.fullname || '',
        dob: page.formattedDob || '',
        gender: page.gender || '',
        email: page.email || '',
        age: page.age || '',
        mobile: page.mobile || '',
        address: page.address || '',
        base_premium: page.basePremium || '',
        discount_percentage: page.discountPercent || '',
        final_premium: page.finalPremium || '',
        medical_declaration: page.dropDownMedicalData,
        policy: page.selectedPolicyTerm,
        plan_type: page.selectedPlanType,
        // status:"submitted"
      };

      console.log('from draft api', bh.local.policyPayload);

      bh = this.sd_3mZlzEDipDyX5VHV(bh);
      //appendnew_next_sd_BaASGRSUhzcJ1XO7
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_BaASGRSUhzcJ1XO7');
    }
  }

  async sd_3mZlzEDipDyX5VHV(bh) {
    try {
      let requestOptions = {
        url: 'http://localhost:8081/api/policy/draft',
        method: 'post',
        responseType: 'json',
        headers: {},
        params: {},
        body: bh.local.policyPayload,
      };
      bh.local.submitResponse = await this.sdService.nHttpRequest(
        requestOptions
      );
      bh = this.sd_0gJlIb9w2IZHs7CF(bh);
      //appendnew_next_sd_3mZlzEDipDyX5VHV
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_3mZlzEDipDyX5VHV');
    }
  }

  sd_0gJlIb9w2IZHs7CF(bh) {
    try {
      const page = this.page;
      console.log('Resetting Form Fields');

      // Basic Fields

      if (page.policyForm) {
        page.policyForm.reset();
      }

      page.fullname = null;

      page.dob = null;

      page.formattedDob = null;

      page.gender = null;

      page.age = null;

      page.mobile = null;

      page.email = null;

      page.address = null;

      // Policy Fields

      page.selectedPolicyTerm = null;

      page.selectedPlanType = null;

      // Premium Fields

      page.basePremium = null;

      page.discountPercent = null;
      page.final_premium = null;

      // Reset Medical Declaration

      if (bh.dropDownMedicalData) {
        bh.dropDownMedicalData = bh.dropDownMedicalData.map((item) => {
          return {
            ...item,

            status: false,
          };
        });
      }

      console.log('Form Reset Completed');

      bh = this.sd_Ni1omuF0FiDLOeKe(bh);
      //appendnew_next_sd_0gJlIb9w2IZHs7CF
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_0gJlIb9w2IZHs7CF');
    }
  }

  sd_Ni1omuF0FiDLOeKe(bh) {
    try {
      this.__page_injector__.get(MatSnackBar).open('Policy Drafted', '', {
        duration: 4000,
        direction: 'ltr',
        horizontalPosition: 'center',
        verticalPosition: 'bottom',
      });
      bh = this.sd_M7a7WSBYYPANORrv(bh);
      //appendnew_next_sd_Ni1omuF0FiDLOeKe
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_Ni1omuF0FiDLOeKe');
    }
  }

  async sd_M7a7WSBYYPANORrv(bh) {
    try {
      const { paramObj: qprm, path: path } =
        this.sdService.getPathAndQParamsObj('/app/dashboard');
      await this.__page_injector__
        .get(Router)
        .navigate([this.sdService.formatPathWithParams(path, undefined)], {
          queryParams: Object.assign(qprm, ''),
        });
      //appendnew_next_sd_M7a7WSBYYPANORrv
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_M7a7WSBYYPANORrv');
    }
  }

  sd_VTXV9ceYX0fC0UiH(bh) {
    try {
      const page = this.page;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (page.email && !emailRegex.test(page.email)) {
        page.emailError = 'Please enter valid email ';
      } else {
        page.emailError = '';
      }

      console.log('from emailerror', page.emailError);

      // // Regex for email and a standard 10-digit phone number
      // const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      // const phoneRegex = /^[0-9]{10}$/;

      // // Test your inputs (update the paths to match where your input data is bound)
      // const emailInput = bh.local.userEmail || "";
      // const phoneInput = bh.local.userPhone || "";

      // // If the regex test passes, error is false. If it fails, error is true.
      // bh.local.emailHasError = !emailRegex.test(emailInput);
      // bh.local.phoneHasError = !phoneRegex.test(phoneInput);

      return bh;
      //appendnew_next_sd_VTXV9ceYX0fC0UiH
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_VTXV9ceYX0fC0UiH');
    }
  }

  sd_AmOR8P86OH45o7Wv(bh) {
    try {
      const page = this.page;
      const mobileRegex = /^[0-9]{10}$/;

      if (page.mobile && !mobileRegex.test(page.mobile)) {
        page.mobileError = 'Mobile number must be 10 digits';
      } else {
        page.mobileError = '';
      }

      return bh;
      //appendnew_next_sd_AmOR8P86OH45o7Wv
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_AmOR8P86OH45o7Wv');
    }
  }

  sd_JN0aABfJhKzQdWH3(bh) {
    try {
      const page = this.page;
      const selectedDate = new Date(page.dob);

      const today = new Date();

      // Calculate age
      let age = today.getFullYear() - selectedDate.getFullYear();

      const monthDifference = today.getMonth() - selectedDate.getMonth();

      if (
        monthDifference < 0 ||
        (monthDifference === 0 && today.getDate() < selectedDate.getDate())
      ) {
        age--;
      }

      page.age = age;

      if (!page.dob) {
        page.dateError = 'Date of birth is required';
      } else if (selectedDate > today) {
        page.dateError = 'Future date is not allowed';
      } else if (age < 18) {
        page.dateError = 'Age must be greater than 18';
      } else if (age > 65) {
        page.dateError = 'Age must be less than 65';
      } else {
        page.dateError = '';
      }

      console.log('date validation');
      //appendnew_next_sd_JN0aABfJhKzQdWH3
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_JN0aABfJhKzQdWH3');
    }
  }

  sd_S7he6guq8LFGT1rC(bh) {
    try {
      const page = this.page;
      console.log(page.dropDownMedicalData);

      return bh;
      //appendnew_next_sd_S7he6guq8LFGT1rC
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_S7he6guq8LFGT1rC');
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
  //appendnew_flow_plicy_formComponent_Catch
}
