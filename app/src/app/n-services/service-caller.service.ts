// _neu_generated_code__dont_modify_directly_
//append_imports_start

import * as sd_5MBeJPmt8Tr6AYn0 from 'app/sd-services/dashboardServices'; //_splitter_
import { Injectable } from '@angular/core'; //_splitter_
//append_imports_end
@Injectable({ providedIn: 'root' })
export class NeuServiceInvokerService {
  constructor(
    private sd_5MBeJPmt8Tr6AYn0: sd_5MBeJPmt8Tr6AYn0.dashboardServices
  ) {}
  invoke(
    injectedServiceId: string,
    methodName: string,
    ...methodArguments: any[]
  ) {
    return this[injectedServiceId][methodName](...methodArguments);
  }
}
