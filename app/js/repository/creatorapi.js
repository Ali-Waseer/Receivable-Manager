//create a fetch api to get the data from the server
async function fetchData(url) {
  try {
    let response = await fetch(url);
    if (!response.ok) {
      throw new Error("Network response was not ok " + response.statusText);
    }
    let data = await response.json();
    return data;
  } catch (error) {
    console.error("There has been a problem with your fetch operation:", error);
  }
}

function SearchpartnerData(partnerName, partnerType, callback) {
  const apiConfig = {
    api_name: "createComplianceRecord", // The function name from your URL
    workspace_name: "flyingcolourbusinesssetups",
    http_method: "POST",
    content_type: "application/json",
    payload: {
      fullName: `${partnerName}`,
      nationality: "India",
      gender: "Male",
      apitype: "SearchRecord",
      partnerType: `${partnerType}`,
    },
    query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",
  };

  ZOHO.CREATOR.API.invokecustomapi(apiConfig)
    .then((response) => {
      console.log(response);
      const parsedResponse = JSON.parse(response.result);

      // Extract the data array
      const responseData = parsedResponse.data.data;
      if (responseData.length > 0) {
        callback(responseData);
        if (partnerType === "Corporate") {
          const data = response.data.data[0];
          const corporatePartnerName = data.Name;
          const corporatePartnerType = data.Company_Type;
          console.log(
            `Partner Name: ${corporatePartnerName}, Partner Type: ${corporatePartnerType}`
          );
        }
      }
    })
    .catch((error) => {
      console.error(error);
    });
}

function ValidateCrmFormShareholder(Name, Nationality, Gender, callback) {
  const apiConfig = {
    api_name: "createComplianceRecord", // The function name from your URL
    workspace_name: "flyingcolourbusinesssetups",
    http_method: "POST",
    content_type: "application/json",
    query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",

    payload: {
      apitype: "ValidatePartners",
      Partner_Type: "Shareholder",
      Name: `${Name}`,
      Nationality: `${Nationality}`,
      Gender: `${Gender}`,
    },
  };

  ZOHO.CREATOR.API.invokecustomapi(apiConfig)
    .then((response) => {
      console.log(response);
      if (response != "") {
        const parsedResponse = JSON.parse(response.result);
        if (parsedResponse.data == "") {
          const duplicaterecord = false;
          callback(parsedResponse, duplicaterecord);
        } else {
          const duplicaterecord = true;
          callback(parsedResponse, duplicaterecord);
        }
      }
    })
    .catch((error) => {
      console.error(error);
    });
}
function ValidateCrmFormCorporate(Name, Company_Type, callback) {
  const apiConfig = {
    api_name: "createComplianceRecord", // The function name from your URL
    workspace_name: "flyingcolourbusinesssetups",
    http_method: "POST",
    content_type: "application/json",
    query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",

    payload: {
      apitype: "ValidatePartners",
      Partner_Type: "Corporate",
      Name: `${Name}`,
      Company_Type: `${Company_Type}`,
    },
  };

  ZOHO.CREATOR.API.invokecustomapi(apiConfig)
    .then((response) => {
      if (response != "") {
        const parsedResponse = JSON.parse(response.result);
        if (parsedResponse.data == "") {
          const duplicaterecord = false;
          callback(parsedResponse, duplicaterecord);
        } else {
          const duplicaterecord = true;
          callback(parsedResponse, duplicaterecord);
        }
      }
    })
    .catch((error) => {
      console.error(error);
    });
}
function SaveComplianceRecord(formParams, callback) {
  const payload = {
    apitype: "createComplianceRecord",
    ...formParams,
  };
  const apiConfig = {
    api_name: "createComplianceRecord", // The function name from your URL
    workspace_name: "flyingcolourbusinesssetups",
    http_method: "POST",
    content_type: "application/json",
    query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",

    payload: payload,
  };
  console.log(apiConfig);
  ZOHO.CREATOR.API.invokecustomapi(apiConfig)
    .then((response) => {
      console.log(response);
      const parsedResponse = JSON.parse(response.result);
      const responseData = parsedResponse.data;
      if (responseData != null) {
        callback(responseData);
      }
    })
    .catch((error) => {
      console.error(error);
    });
}

function EditComplianceRecord(formParams, callback) {
  let shareholderid = { shareholderid: window.editing_partnerId };
  const payload = {
    apitype: "Editcompliants",
    ...formParams,
    ...shareholderid,
  };
  const apiConfig = {
    api_name: "createComplianceRecord", // The function name from your URL
    workspace_name: "flyingcolourbusinesssetups",
    http_method: "POST",
    content_type: "application/json",
    query_params: "publickey=wtwPD5nzjraP2hbeFGJXWnKYQ",

    payload: payload,
  };

  ZOHO.CREATOR.API.invokecustomapi(apiConfig)
    .then((response) => {
      console.log(response);
      const parsedResponse = JSON.parse(response.result);
      const responseData = parsedResponse.data;
      if (responseData != null || responseData != "") {
        callback(responseData);
      }
    })
    .catch((error) => {
      console.error(error);
    });
}

function GetActiveInbquiryBasedCompliantlist(deal, callbacks) {
  const payload = {
    deal: `${deal}`,

    apitype: "GetActiveInbquiryBasedCompliantlist",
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
      callbacks(responseData);
    })
    .catch((error) => {
      console.error(error);
    });
}

function getEditingShareholderDetail(editing_partnerId, callback) {
  const payload = {
    id: `${editing_partnerId}`,

    apitype: "getShareholderDetailsbyid",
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
//www.zohoapis.com/creator/custom/flyingcolourbusinesssetups/uploadFileIntoCRM?publickey=0nSxj8Pqpb7T9RZet2aKH45aX
function uploadFileCrmFormShareholder(file, callback) {
  let payload = {
    base64_file: file.data,

    file_name: file.filename,
  };
  const apiConfig = {
    api_name: "uploadFileIntoCRM", // The function name from your URL
    workspace_name: "flyingcolourbusinesssetups",
    http_method: "POST",
    content_type: "application/json",
    query_params: "publickey=0nSxj8Pqpb7T9RZet2aKH45aX",

    payload: payload,
  };

  ZOHO.CREATOR.API.invokecustomapi(apiConfig)
    .then((response) => {
      window.isFileUploaded = true;
      compliance.disableSubmit(false);
      console.log(response);
      if (response != "") {
        const parsedResponse = JSON.parse(response.result);
        let fileid = parsedResponse.data[0].details.id;
        console.log(file.id);
        window.uploadedFileid = fileid;
        window.hasNewfileuploadedonEdit = true;
        showToast(
          "File Uploaded Successfully",
          window.dom_complianceForm,
          false,
          true
        );
      }
    })
    .catch((error) => {
      compliance.disableSubmit(false);
      clearFileUploadifError(null);
      console.error(error);
    });
}

function downlodFileCrmFormShareholder(
  zfsid,
  sharedetails_id,
  fileid,
  callback
) {
  let payload = {
    apitype: "download",
    zfsid: zfsid,
    sharedetails_id: sharedetails_id,
    fileid: fileid,
  };
  const apiConfig = {
    api_name: "uploadFileIntoCRM", // The function name from your URL
    workspace_name: "flyingcolourbusinesssetups",
    http_method: "POST",
    content_type: "application/json",
    query_params: "publickey=0nSxj8Pqpb7T9RZet2aKH45aX",

    payload: payload,
  };

  ZOHO.CREATOR.API.invokecustomapi(apiConfig)
    .then((response) => {
      console.log(response);
      if (response != "") {
        // const parsedResponse = JSON.parse(response);
        const base64 = response.result;
        const base64Image = base64;
        callback(base64Image);
      }
    })
    .catch((error) => {
      console.error(error);
    });
}
