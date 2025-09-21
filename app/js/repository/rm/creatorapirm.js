
class RMApi {
  constructor() {}

  createApiConfig(apiName, payload, queryParams) {
    return {
      api_name: apiName,
      workspace_name: "flyingcolourbusinesssetups",
      http_method: "POST",
      content_type: "application/json",
      payload: payload,
      public_key: "DgjMuAXBYneR8JtzUb6t2pWB0"
    };
  }

  async getBizCompanies({
    pageno = 1,
    perpagecount = 200,
    searchText = "",
    companyid = "",
  }) {
    const payload = {
      apitype: "getBizCompanies",
      subtype: "getCompnies",
      tab: window?.maintab,
      pageNo: pageno,
      perpagecount: perpagecount
    };
    const apiConfig = this.createApiConfig(
      "Receivables_Manger_Centralized_End_Point",
      payload,
      "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
    );
    Object.freeze(apiConfig);
    
    try {
      let response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig);
      const parsedResponse = JSON.parse(response.result);
      const responseData = parsedResponse.data;
      return {
        count: responseData[0],  // First item is the count
        data: responseData[1]    // Second item is the records array
      };
    } catch (error) {
      console.error("Error fetching biz companies:", error);
      return {
        count: 0,
        data: []
      };
    }
  }
  async getTaxCompanies({
    pageno = 1,
    perpagecount = 200,
    searchText = "",
    companyid = "",
  }) {
    const payload = {
      apitype: "getTaxCompanies",
      subtype: "getCompnies",
      tab: window?.maintab,
      pageNo: pageno,
      perpagecount: perpagecount
    };
    const apiConfig = this.createApiConfig(
      "Receivables_Manger_Centralized_End_Point",
      payload,
      "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
    );
    Object.freeze(apiConfig);
    
    try {
      let response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig);
            const sanitizedData = response.result.replace(/[\u0000-\u001F]/g, "");
            const parsedResponse = JSON.parse(sanitizedData);
      const responseData = parsedResponse.data;
      return {
        count: responseData[0],  // First item is the count
        data: responseData[1]    // Second item is the records array
      };
    } catch (error) {
      console.error("Error fetching tax companies:", error);
      return {
        count: 0,
        data: []
      };
    }
  }
   
  async getAllFollowups({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
    fields
  }){
    const payload = {
      apitype: "aggridfncm",
      subtype: "getAllFollowups",
      companyid: companyid,
      searchtext: searchText, // Fixed typo: serachtext -> searchtext
      ownerEmail: "",
      companytype: "",
      pageNo: pageno,
      perpagecount: perpagecount,
      fields: fields,
      username

    };
    const apiConfig = this.createApiConfig(
      "Receivables_Manger_Centralized_End_Point",
      payload,
      "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
    );
    Object.freeze(apiConfig);
    try {
      let response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig); // Fixed typo: responxe -> response
     // response = await response.json();
     let sanitizedData = response.result;
       sanitizedData = sanitizedData.replaceAll("\\n"," ");
      sanitizedData = sanitizedData.replaceAll("\\t"," ");
      sanitizedData = sanitizedData.replaceAll("\\r"," ");
      // \r\n




      console.log(sanitizedData.substring(0,28))
      
      const parsedResponse = JSON.parse(sanitizedData);
      console.log(parsedResponse)
      const responseData = JSON.parse("[" + parsedResponse.data + "]");
console.log(responseData)
      return {
        count: responseData[0],
        data: responseData[1],
      };
    } catch (error) {
      console.error(error);
      return [];
    }
  }
  async getTodayFollowups({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
    fields
  }){
    const payload = {
      apitype: "aggridfncm",
      subtype: "getTodayFollowups",
      companyid: companyid,
      searchtext: searchText, // Fixed typo: serachtext -> searchtext
      ownerEmail: "",
      companytype: "",
      pageNo: pageno,
      perpagecount: perpagecount,
      fields: fields,
      username

    };
    const apiConfig = this.createApiConfig(
      "Receivables_Manger_Centralized_End_Point",
      payload,
      "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
    );
    Object.freeze(apiConfig);
    try {
      let response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig); // Fixed typo: responxe -> response
      const parsedResponse = JSON.parse(response.result);
      console.log(parsedResponse)
      const responseData = JSON.parse("[" + parsedResponse.data + "]");
console.log(responseData)
      return {
        count: responseData[0],
        data: responseData[1],
      };
    } catch (error) {
      console.error(error);
      return {
        count: 0,
        data: []

      }
    }
  }

  async getOtherFollowup({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
    fields
  }) {
    const payload = {
      apitype: "aggridfncm",
      subtype: "getotherFollowup",
      companyid: companyid,
      searchtext: searchText, // Fixed typo: serachtext -> searchtext
      ownerEmail: "",
      companytype: "",
      pageNo: pageno,
      perpagecount: perpagecount,
      fields: fields

    };
    const apiConfig = this.createApiConfig(
      "Receivables_Manger_Centralized_End_Point",
      payload,
      "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
    );
    Object.freeze(apiConfig);
    try {
      let response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig); // Fixed typo: responxe -> response
      const parsedResponse = JSON.parse(response.result);
      console.log(parsedResponse)
      const responseData = JSON.parse("[" + parsedResponse.data + "]");
console.log(responseData)
      return {
        count: responseData[0],
        data: responseData[1],
      };
    } catch (error) {
      console.error(error);
      return [];
    }
  }
  async getCompanyWithoutAR({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
  }) {
    const payload = {
      apitype: "getMissingCompany",
      subtype: "getMissingCompany",
      companyid: companyid,
      searchtext: searchText, // Fixed typo: serachtext -> searchtext
      ownerEmail: "",
      companytype: "",
      pageNo: pageno,
      perpagecount: perpagecount,

    };
    const apiConfig = this.createApiConfig(
      "Receivables_Manger_Centralized_End_Point",
      payload,
      "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
    );
    Object.freeze(apiConfig);
    try {
      let response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig); // Fixed typo: responxe -> response
      console.log(response.result);
      const sanitizedData = response.result.replace(/[\u0000-\u001F]/g, "");
//const responseData = JSON.parse("[" + sanitizedData + "]");
      const parsedResponse = JSON.parse(sanitizedData);
      console.log(parsedResponse)
      const responseData = parsedResponse//JSON.parse("[" + parsedResponse.data + "]");
console.log(responseData)
      return {
        count: responseData.count,
        data: responseData.data[0],
      };
    } catch (error) {
      console.error(error);
      return [];
    }
  }
  

  async getaggridfilterlist(pageno, perpagecount, searchText) {
    const payload = {
      apitype: "aggridfn",
      subtype: "getfilterlist",
      pageNo: pageno,
      perpagecount: perpagecount,
      searchtext: searchText, // Fixed typo: serachtext -> searchtext
      username: window.username,
      usertype: "Receivables Manager"
    };
    const apiConfig = this.createApiConfig(
      "Receivables_Manger_Centralized_End_Point", 
      payload,
      "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
    );
    Object.freeze(apiConfig);
    try {
      let response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig); // Fixed typo: responxe -> response
      const parsedResponse = JSON.parse(response.result);
      return {
        data: parsedResponse.data
      };
    } catch (error) {
      console.error(error);
      return [];
    }
  }

  async createaggrid(jsons, filtername) {
    const payload = {
      apitype: "aggridfn",
      subtype: "creategridfilter",
      jsons: jsons,
      filtername: filtername,
      username: window.username,
      usertype: "Receivables Manager",
      pageNo: "1",
      perpagecount: "200",
      serachtext: ""
    };
    const apiConfig = this.createApiConfig(
      "Receivables_Manger_Centralized_End_Point",
      payload,
      "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
    );
    Object.freeze(apiConfig);
    try {
      let responxe = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig);
      const parsedResponse = JSON.parse(responxe.result);
      const responseData = parsedResponse.data;
      let data = {
        data: responseData
      };
      return data;
    } catch (error) {
      console.error(error);
    }
    return [];
  }

  async deleteaggridfilter(id) {
    const payload = {
      apitype: "aggridfn",
      subtype: "deletegridfilter",
      id: id
    };
    const apiConfig = this.createApiConfig(
      "Receivables_Manger_Centralized_End_Point",
      payload,
      "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
    );
    Object.freeze(apiConfig);
    try {
      let responxe = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig);
      const parsedResponse = JSON.parse(responxe.result);
      const responseData = parsedResponse.data;
      let data = {
        data: responseData
      };
      return data;
    } catch (error) {
      console.error(error);
    }
    return [];
  }

  async getBizExpired45Companies({
    pageno = 1,
    perpagecount = 200,
    searchText = "",
    companyid = "",
  }) {
    const payload = {
      apitype: "getBizExpired45Companies",
      subtype: "getCompnies",
      tab: window?.maintab,
      pageNo: pageno,
      perpagecount: perpagecount
    };
    const apiConfig = this.createApiConfig(
      "Receivables_Manger_Centralized_End_Point",
      payload,
      "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
    );
    Object.freeze(apiConfig);
    
    try {
      let response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig);
      const parsedResponse = JSON.parse(response.result);
      const responseData = parsedResponse.data;
      return {
        count: responseData[0],  // First item is the count
        data: responseData[1]    // Second item is the records array
      };
    } catch (error) {
      console.error("Error fetching biz expired 45 companies:", error);
      return {
        count: 0,
        data: []
      };
    }
  }

  async getCompanyWithoutExpiry({
      pageno = 1,
      perpagecount = 200,
      searchText = "",
      companyid = "",
  }) {
      const payload = {
          apitype: "getCompanyWithoutExpiry",
          subtype: "getCompnies",
          tab: window?.maintab,
          pageNo: pageno,
          perpagecount: perpagecount
      };
      const apiConfig = this.createApiConfig(
          "Receivables_Manger_Centralized_End_Point",
          payload,
          "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
      );
      Object.freeze(apiConfig);
      try {
          let response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig);
          const parsedResponse = JSON.parse(response.result);
          const responseData = parsedResponse.data;
          return {
              count: responseData[0],
              data: responseData[1]
          };
      } catch (error) {
          console.error("Error fetching non-expired companies:", error);
          return { count: 0, data: [] };
      }
  }

}