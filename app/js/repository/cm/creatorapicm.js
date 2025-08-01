class CMApi {
  constructor() {}

  async getMyCompanies({
    pageno=1,
    perpagecount=200,
    searchText = "",

    companyid = "",
  }) {
    const payload = {
      apitype: "aggridfncm",
      subtype: "getCompnies",
      companyid: companyid,
      tab: window?.maintab,
      serachtext: "",
      ownerEmail: "",
      companytype: "",

      pageNo: pageno,
      perpagecount: perpagecount,
      serachtext: searchText,
    };
    const apiConfig = {
      api_name: "createComplianceRecord", // The function name from your URL
      workspace_name: "flyingcolourbusinesssetups",
      http_method: "POST",
      content_type: "application/json",
      payload: payload,
      query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",
    };
    try {
      let responxe = await ZOHO.CREATOR.API.invokecustomapi(apiConfig);

      const parsedResponse = JSON.parse(responxe.result);

      // Extract the data array
      const responseData = parsedResponse.data;

      let data = {
        count: responseData[0]["count"],
        data: responseData[1],
      };

      return data;
    } catch (error) {
      console.error(error);
    }
    return [];
  }
 
  async getOtherFollowup({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
  }) {
    const payload = {
      apitype: "aggridfncm",
      subtype: "getotherFollowup",
      companyid: companyid,

      serachtext: "",
      ownerEmail: "",
      companytype: "",

      pageNo: "1",
      perpagecount: "200",
      serachtext: searchText,
    };
    const apiConfig = {
      api_name: "createComplianceRecord", // The function name from your URL
      workspace_name: "flyingcolourbusinesssetups",
      http_method: "POST",
      content_type: "application/json",
      payload: payload,
      query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",
    };
    try {
      let responxe = await ZOHO.CREATOR.API.invokecustomapi(apiConfig);

      const parsedResponse = JSON.parse(responxe.result);

      // Extract the data array
      const responseData = parsedResponse.data;

      let data = {
        count: responseData[0]["count"],
        data: responseData[1],
      };

      return data;
    } catch (error) {
      console.error(error);
    }
    return [];
  }
  async getCompanyDocuments({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
  }) {
    const payload = {
      apitype: "aggridfncm",
      subtype: "getCompanyDocument",
      companyid: companyid,

      serachtext: "",
      ownerEmail: "",
      companytype: "",

      pageNo: "1",
      perpagecount: "200",
      serachtext: searchText,
    };
    const apiConfig = {
      api_name: "createComplianceRecord", // The function name from your URL
      workspace_name: "flyingcolourbusinesssetups",
      http_method: "POST",
      content_type: "application/json",
      payload: payload,
      query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",
    };
    try {
      let responxe = await ZOHO.CREATOR.API.invokecustomapi(apiConfig);

      const parsedResponse = JSON.parse(responxe.result);

      // Extract the data array
      const responseData = parsedResponse.data;
      let data = {
        data: responseData,
      };
      return data;
    } catch (error) {
      console.error(error);
    }
    return [];
  }

  async getCompanySublead({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
  }) {
    const payload = {
      apitype: "aggridfncm",
      subtype: "getCompanySubleadsh",
      companyid: companyid,

      serachtext: "",
      ownerEmail: "",
      companytype: "",

      pageNo: "1",
      perpagecount: "200",
      serachtext: searchText,
    };
    const apiConfig = {
      api_name: "createComplianceRecord", // The function name from your URL
      workspace_name: "flyingcolourbusinesssetups",
      http_method: "POST",
      content_type: "application/json",
      payload: payload,
      query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",
    };
    try {
      let responxe = await ZOHO.CREATOR.API.invokecustomapi(apiConfig);

      const parsedResponse = JSON.parse(responxe.result);

      // Extract the data array
      const responseData = parsedResponse.data;
      let data = {
        data: responseData,
      };
      return data;
    } catch (error) {
      console.error(error);
    }
    return [];
  }

  async getCompanySubleadNof({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
    subleadid = "",
  }) {
    const payload = {
      apitype: "aggridfncm",
      subtype: "getCompanySubleadNofSh",
      companyid: companyid,
      subleadid: subleadid,

      serachtext: "",
      ownerEmail: "",
      companytype: "",

      pageNo: "1",
      perpagecount: "200",
      serachtext: searchText,
    };
    const apiConfig = {
      api_name: "createComplianceRecord", // The function name from your URL
      workspace_name: "flyingcolourbusinesssetups",
      http_method: "POST",
      content_type: "application/json",
      payload: payload,
      query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",
    };
    try {
      let responxe = await ZOHO.CREATOR.API.invokecustomapi(apiConfig);

      const parsedResponse = JSON.parse(responxe.result);

      // Extract the data array
      const responseData = parsedResponse.data;
      let data = {
        data: responseData,
      };
      return data;
    } catch (error) {
      console.error(error);
    }
    return [];
  }

  async GetcompanySharedetails({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
  }) {
    const payload = {
      apitype: "aggridfncm",
      subtype: "GetcompanySharedetails",
      companyid: companyid,

      serachtext: "",
      ownerEmail: "",
      companytype: "",

      pageNo: "1",
      perpagecount: "200",
      serachtext: searchText,
    };
    const apiConfig = {
      api_name: "createComplianceRecord", // The function name from your URL
      workspace_name: "flyingcolourbusinesssetups",
      http_method: "POST",
      content_type: "application/json",
      payload: payload,
      query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",
    };
    try {
      let responxe = await ZOHO.CREATOR.API.invokecustomapi(apiConfig);

      const parsedResponse = JSON.parse(responxe.result);

      // Extract the data array
      const responseData = parsedResponse.data;
      let data = {
        data: responseData,
      };
      return data;
    } catch (error) {
      console.error(error);
    }
    return [];
  }

  async GetDeclineCompanyLog({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
  }) {
    const payload = {
      apitype: "aggridfncm",
      subtype: "GetDeclineCompanyLog",
      companyid: companyid,

      serachtext: "",
      ownerEmail: "",
      companytype: "",

      pageNo: "1",
      perpagecount: "200",
      serachtext: searchText,
    };
    const apiConfig = {
      api_name: "createComplianceRecord", // The function name from your URL
      workspace_name: "flyingcolourbusinesssetups",
      http_method: "POST",
      content_type: "application/json",
      payload: payload,
      query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",
    };
    try {
      let responxe = await ZOHO.CREATOR.API.invokecustomapi(apiConfig);

      const parsedResponse = JSON.parse(responxe.result);

      // Extract the data array
      const responseData = parsedResponse.data;

      let data = {
        data: responseData[0],
      };

      return data;
    } catch (error) {
      console.error(error);
    }
    return [];
  }
  async GetcrmCompanyDeclineReason({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
  }) {
    const payload = {
      apitype: "aggridfncm",
      subtype: "getCrmDeclineReason",
      companyid: companyid,

      serachtext: "",
      ownerEmail: "",
      companytype: "",

      pageNo: "1",
      perpagecount: "200",
      serachtext: searchText,
    };
    const apiConfig = {
      api_name: "createComplianceRecord", // The function name from your URL
      workspace_name: "flyingcolourbusinesssetups",
      http_method: "POST",
      content_type: "application/json",
      payload: payload,
      query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",
    };
    try {
      let responxe = await ZOHO.CREATOR.API.invokecustomapi(apiConfig);

      const parsedResponse = JSON.parse(responxe.result);

      // Extract the data array
      const responseData = parsedResponse.data;

      let data = {
        data: responseData[0],
      };

      return data;
    } catch (error) {
      console.error(error);
    }
    return [];
  }

  async SaveDeclinecompany(json) {
    const payload = {
      apitype: "aggridfncm",
      subtype: "Declineshcompany",

      json: json,
      serachtext: "",
      ownerEmail: "",
      companytype: "",

      pageNo: "1",
      perpagecount: "200",
    };
    const apiConfig = {
      api_name: "createComplianceRecord", // The function name from your URL
      workspace_name: "flyingcolourbusinesssetups",
      http_method: "POST",
      content_type: "application/json",
      payload: payload,
      query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",
    };
    try {
      let responxe = await ZOHO.CREATOR.API.invokecustomapi(apiConfig);

      const parsedResponse = JSON.parse(responxe.result);

      // Extract the data array
      const data = parsedResponse.data;

      return data;
    } catch (error) {
      console.error(error);
    }
    return [];
  }

  async getaggridfilterlist(pageno, perpagecount, searchText) {
    const payload = {
      apitype: "aggridfn",
      subtype: "getfilterlist",
      usertype: "Client Manager",
      pageNo: "1",
      perpagecount: "200",
      serachtext: "",
    };
    const apiConfig = {
      api_name: "createComplianceRecord", // The function name from your URL
      workspace_name: "flyingcolourbusinesssetups",
      http_method: "POST",
      content_type: "application/json",
      payload: payload,
      query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",
    };
    try {
      let responxe = await ZOHO.CREATOR.API.invokecustomapi(apiConfig);

      const parsedResponse = JSON.parse(responxe.result);

      // Extract the data array
      const responseData = parsedResponse.data;

      let data = {
        data: responseData,
      };

      return data;
    } catch (error) {
      console.error(error);
    }
    return [];
  }
  async createaggrid(jsons, filtername) {
    const payload = {
      apitype: "aggridfn",
      subtype: "creategridfilter",
      jsons: jsons,
      filtername: filtername,
      username: "hasif",
      usertype: "Client Manager",
      pageNo: "1",
      perpagecount: "200",
      serachtext: "",
    };
    const apiConfig = {
      api_name: "createComplianceRecord", // The function name from your URL
      workspace_name: "flyingcolourbusinesssetups",
      http_method: "POST",
      content_type: "application/json",
      payload: payload,
      query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",
    };
    try {
      let responxe = await ZOHO.CREATOR.API.invokecustomapi(apiConfig);

      const parsedResponse = JSON.parse(responxe.result);

      // Extract the data array
      const responseData = parsedResponse.data;

      let data = {
        data: responseData,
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
      id: id,
    };
    const apiConfig = {
      api_name: "createComplianceRecord", // The function name from your URL
      workspace_name: "flyingcolourbusinesssetups",
      http_method: "POST",
      content_type: "application/json",
      payload: payload,
      query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",
    };
    try {
      let responxe = await ZOHO.CREATOR.API.invokecustomapi(apiConfig);

      const parsedResponse = JSON.parse(responxe.result);

      // Extract the data array
      const responseData = parsedResponse.data;

      let data = {
        data: responseData,
      };

      return data;
    } catch (error) {
      console.error(error);
    }
    return [];
  }
}
