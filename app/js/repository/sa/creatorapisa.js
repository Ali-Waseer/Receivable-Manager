class salesApi {
  constructor() {}

  getMyInquiry(editing_partnerId, callback) {
    const payload = {
      id: `${editing_partnerId}`,

      apitype: "getInquirylist",
      subtype: "MY-INQUIRY",
    };
    const apiConfig = {
      api_name: "createComplianceRecord", // The function name from your URL
      workspace_name: "flyingcolourbusinesssetups",
      http_method: "POST",
      content_type: "application/json",
      payload: payload,
      query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",
    };

    ZOHO.CREATOR.API.invokecustomapi(apiConfig)
      .then((response) => {
        console.log(response);
        const parsedResponse = JSON.parse(response.result);

        // Extract the data array
        const responseData = parsedResponse.data;
        if (responseData.length > 0) {
          callback(responseData);
        }
      })
      .catch((error) => {
        console.error(error);
      });
  }
}
