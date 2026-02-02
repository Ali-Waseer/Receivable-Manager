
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

  async getUserInfo() {
    let loginUser = await window.ZOHO.CREATOR.UTIL.getInitParams();
    let loginUser2 = await window.ZOHO.CREATOR.UTIL.getInitParams().loginUser;
    console.log("loginUser", loginUser);

  const payload = {
    apitype: "getLoginUserData",
    subtype: "",
    email: loginUser?.loginUser
  };

  const apiConfig = this.createApiConfig(
    "Receivables_Manger_Centralized_End_Point",
    payload,
    "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
  );

  Object.freeze(apiConfig);

  try {
    const response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig);
    let result = response.result;
    // If result is already an object
    if (typeof result === "object") {
      return result;
    }
    // If result is string → parse it
    if (typeof result === "string") {
      const sanitized = result.replace(/[\u0000-\u001F]/g, "");
      return JSON.parse(sanitized);
    }
    return result;

  } catch (error) {
    console.error("getLoginUserInfo API Error:", error);
    return null;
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
      return {
        count: parsedResponse.data[0],
        data: parsedResponse.data[1],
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
      // const responseData = JSON.parse("[" + parsedResponse.data + "]");
console.log("getTodayFollowups", parsedResponse)
 return {
        count: parsedResponse.data?.count,
        data: parsedResponse.data?.data,
      };
      // return {
      //   count: responseData[0],
      //   data: responseData[1],
      // };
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
      searchtext: searchText,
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
      let response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig);
         const sanitizedData = response.result.replace(/[\u0000-\u001F]/g, "");
         const parsedResponse = JSON.parse(sanitizedData);
      
      console.log(parsedResponse); 
        return {
        count: parsedResponse.data?.count,
        data: parsedResponse.data?.data,
      };
    } catch (error) {
      console.error(error);
      return {
        count: 0,
        data: [],
      };
    }
  }
  async getCompanyWithoutAR({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
  }) {
    // loop until returning count is less than per page count
    let respCount = perpagecount;
    let data = [];
    let gaurd = pageno;
    let totalCount = 0;
    while(respCount==perpagecount && gaurd<7){
    const payload = {
      apitype: "getMissingCompany",
      subtype: "getMissingCompany",
      companyid: companyid,
      searchtext: searchText, // Fixed typo: serachtext -> searchtext
      ownerEmail: "",
      companytype: "",
      pageNo: gaurd,
      perpagecount: perpagecount,

    };
          gaurd++

    const apiConfig = this.createApiConfig(
      "Receivables_Manger_Centralized_End_Point",
      payload,
      "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
    );
    Object.freeze(apiConfig);
    try {
      let response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig); // Fixed typo: responxe -> response
     // console.log(response.result);
      const sanitizedData = response.result.replace(/[\u0000-\u001F]/g, "");
//const responseData = JSON.parse("[" + sanitizedData + "]");
      const parsedResponse = JSON.parse(sanitizedData);
    //  console.log(parsedResponse)
      const responseData = parsedResponse//JSON.parse("[" + parsedResponse.data + "]");
//console.log(responseData)
      // return {
      //   count: responseData.count,
      //   data: responseData.data[0],
      // };
      data.push(...responseData.data[0]);
      respCount = responseData.count;
      totalCount += Number(responseData.count);
    } catch (error) {
      console.error(error);
      return [];
    }
  }
  return {
    totalCount,
    data: data.sort((a, b) => b.Modified_Time.localeCompare(a.Modified_Time))
  }
  }

   async getBizCompanies({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
  }) {
    // loop until returning count is less than per page count
    let respCount = perpagecount;
    let data = [];
    let gaurd = pageno;
    let totalCount = 0;
    while(respCount==perpagecount && gaurd<7){
    const payload = {
      apitype: "getBizCompanies",
      subtype: "getBizCompanies",
      companyid: companyid,
      searchtext: searchText, // Fixed typo: serachtext -> searchtext
      ownerEmail: "",
      companytype: "",
      pageNo: gaurd,
      perpagecount: perpagecount,

    };
          gaurd++

    const apiConfig = this.createApiConfig(
      "Receivables_Manger_Centralized_End_Point",
      payload,
      "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
    );
    Object.freeze(apiConfig);
    try {
      let response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig); // Fixed typo: responxe -> response
     // console.log(response.result);
      const sanitizedData = response.result.replace(/[\u0000-\u001F]/g, "");
//const responseData = JSON.parse("[" + sanitizedData + "]");
      const parsedResponse = JSON.parse(sanitizedData);
    //  console.log(parsedResponse)
      const responseData = parsedResponse//JSON.parse("[" + parsedResponse.data + "]");
//console.log(responseData)
      // return {
      //   count: responseData.count,
      //   data: responseData.data[0],
      // };
      data.push(...responseData.data[0]);
      respCount = responseData.count;
      totalCount += Number(responseData.count);
      console.log("BizSetup", data);
      
    } catch (error) {
      console.error(error);
      return [];
    }
  }
  return {
    totalCount,
    data: data.sort((a, b) => b.Modified_Time.localeCompare(a.Modified_Time))
  }
  }

  async getTaxCompanies({

    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
  }) {
    // loop until returning count is less than per page count
    let respCount = perpagecount;
    let data = [];
    let gaurd = pageno;
    let totalCount = 0;
    while(respCount==perpagecount && gaurd<7){
    const payload = {
      apitype: "getTaxCompanies",
      subtype: "getCompanies",
      companyid: companyid,
      searchtext: searchText, // Fixed typo: serachtext -> searchtext
      ownerEmail: "",
      companytype: "",
      pageNo: gaurd,
      perpagecount: perpagecount,

    };
          gaurd++

    const apiConfig = this.createApiConfig(
      "Receivables_Manger_Centralized_End_Point",
      payload,
      "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
    );
    Object.freeze(apiConfig);
    try {
      let response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig); // Fixed typo: responxe -> response
     // console.log(response.result);
      const sanitizedData = response.result.replace(/[\u0000-\u001F]/g, "");
//const responseData = JSON.parse("[" + sanitizedData + "]");
      const parsedResponse = JSON.parse(sanitizedData);
    //  console.log(parsedResponse)
      const responseData = parsedResponse//JSON.parse("[" + parsedResponse.data + "]");
//console.log(responseData)
      // return {
      //   count: responseData.count,
      //   data: responseData.data[0],
      // };
      data.push(...responseData.data[0]);
      respCount = responseData.count;
      totalCount += Number(responseData.count);
    } catch (error) {
      console.error(error);
      return [];
    }
  }
  return {
    totalCount,
    data: data.sort((a, b) => b.Modified_Time.localeCompare(a.Modified_Time))
  }
  }
    async getBizExpired45Companies({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
  }) {
    // loop until returning count is less than per page count
    let respCount = perpagecount;
    let data = [];
    let gaurd = pageno;
    let totalCount = 0;
    while(respCount==perpagecount && gaurd<7){
    const payload = {
       apitype: "getBizExpired45Companies",
      subtype: "getCompnies",
      companyid: companyid,
      searchtext: searchText, // Fixed typo: serachtext -> searchtext
      ownerEmail: "",
      companytype: "",
      pageNo: gaurd,
      perpagecount: perpagecount,

    };
          gaurd++

    const apiConfig = this.createApiConfig(
      "Receivables_Manger_Centralized_End_Point",
      payload,
      "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
    );
    Object.freeze(apiConfig);
    try {
      let response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig); // Fixed typo: responxe -> response
     // console.log(response.result);
      const sanitizedData = response.result.replace(/[\u0000-\u001F]/g, "");
//const responseData = JSON.parse("[" + sanitizedData + "]");
      const parsedResponse = JSON.parse(sanitizedData);
    //  console.log(parsedResponse)
      const responseData = parsedResponse//JSON.parse("[" + parsedResponse.data + "]");
//console.log(responseData)
      // return {
      //   count: responseData.count,
      //   data: responseData.data[0],
      // };
      data.push(...responseData.data[0]);
      respCount = responseData.count;
      totalCount += Number(responseData.count);
    } catch (error) {
      console.error(error);
      return [];
    }
  }
  return {
    totalCount,
    data: data.sort((a, b) => b.Modified_Time.localeCompare(a.Modified_Time))
  }
  }
  
    

 async getCompanyWithoutExpiry({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
  }) {
    // loop until returning count is less than per page count
    let respCount = perpagecount;
    let data = [];
    let gaurd = pageno;
    let totalCount = 0;
    while(respCount==perpagecount && gaurd<7){
    const payload = {
     apitype: "getCompanyWithoutExpiry",
          subtype: "getCompnies",
      companyid: companyid,
      searchtext: searchText, // Fixed typo: serachtext -> searchtext
      ownerEmail: "",
      companytype: "",
      pageNo: gaurd,
      perpagecount: perpagecount,

    };
          gaurd++

    const apiConfig = this.createApiConfig(
      "Receivables_Manger_Centralized_End_Point",
      payload,
      "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
    );
    Object.freeze(apiConfig);
    try {
      let response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig); // Fixed typo: responxe -> response
     // console.log(response.result);
      const sanitizedData = response.result
        .replace(/[\u0000-\u001F\u007F-\u009F]/g, "")
        .trim();
        //const responseData = JSON.parse("[" + sanitizedData + "]");
      const parsedResponse = JSON.parse(sanitizedData);
    //  console.log(parsedResponse)
      const responseData = parsedResponse//JSON.parse("[" + parsedResponse.data + "]");
//console.log(responseData)
      // return {
      //   count: responseData.count,
      //   data: responseData.data[0],
      // };
      data.push(...responseData.data[0]);
      respCount = responseData.count;
      totalCount += Number(responseData.count);
    } catch (error) {
      console.error(error);
     continue;
    }
  }
  return {
    totalCount,
    data: data.sort((a, b) => b.Modified_Time.localeCompare(a.Modified_Time))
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

  

 

}