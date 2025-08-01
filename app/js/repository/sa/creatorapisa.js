class salesApi {
  constructor() {}

  async getMyInquiry(pageno, perpagecount, searchText) {
    const payload = {
      apitype: "getInquirylist",
      subtype: "MY-INQUIRY",
      tab: window?.maintab,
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
        count: responseData[0]["count"],
        data: responseData[1],
      };

      return data;
    } catch (error) {
      console.error(error);
    }
    return [];
  }
  // https://creator.zoho.com/appbuilder/flyingcolourbusinesssetups/fc-order-management/customFunction/Shsalesperson.CrudSalesAggridGridFunction/edit
  async getaggridfilterlist(pageno, perpagecount, searchText) {
    const payload = {
      apitype: "aggridfn",
      subtype: "getfilterlist",
      usertype: "salesperson",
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
      usertype: "salesperson",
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
