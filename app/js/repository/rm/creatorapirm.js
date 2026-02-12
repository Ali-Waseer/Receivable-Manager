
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
      if (typeof result === "object") {
        return result;
      }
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

// sanitizedData = sanitizedData.replace(/\\r\\n/g, '\\n');

// // Optional: Also handle cases where there might be standalone \r or \n as literal escapes
// sanitizedData = sanitizedData.replace(/\\r/g, '\\n');
// sanitizedData = sanitizedData.replace(/\\n/g, '\\n');
//  sanitizedData = response.result.replace(/[\u0000-\u001F]/g, "");
//       // \r\n




      //console.log(sanitizedData.substring(0,28))
      
      const parsedResponse = JSON.parse(sanitizedData);
      console.log(parsedResponse)
    //  const responseData = JSON.parse("[" + parsedResponse.data + "]");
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
    pageno = 1,
    perpagecount = 200,
    searchText = "",
    companyid = "",
  }) {
    // --- CACHING SETUP ---
    const CACHE_KEY = 'bizCompaniesCache';
    const EXPIRY_DURATION_MS = 7200000; // 2 hours in milliseconds
    const now = Date.now();
    
    // Bypass cache if search or specific filtering is active
    const isSearchActive = searchText || companyid;
    
    if (!isSearchActive && typeof localforage !== 'undefined') {
        try {
            // 1. ASYNCHRONOUS Check Cache using localforage.getItem
            const cachedItem = await localforage.getItem(CACHE_KEY);

            if (cachedItem) {
                const { data, expiry } = cachedItem;

                // 2. Check Expiry
                if (now < expiry) {
                    console.log("Returning cached Biz Companies data from IndexedDB.");
                    return data; // Returns the cached object: { totalCount, data: Array }
                } else {
                    console.warn("Biz Companies cache expired. Fetching new data.");
                    await localforage.removeItem(CACHE_KEY); 
                }
            }
        } catch (e) {
            console.error("Error accessing LocalForage cache. Bypassing.", e);
            // If cache check fails, we proceed to fetch
        }
    } else if (isSearchActive) {
        console.log("Search or company ID active. Bypassing cache to get fresh results.");
    }
    else {
      console.log(localforage)
    }
    // --- END ASYNCHRONOUS CACHING CHECK ---


    // --- ORIGINAL FETCH LOGIC (executed on cache miss/expiry/active search) ---
    let respCount = perpagecount;
    let data = [];
    let gaurd = pageno;
    let totalCount = 0;
    
    // Loop fetches up to 7 pages (gaurd < 7)
    while(respCount == perpagecount && gaurd < 7){
        const payload = {
            apitype: "getBizCompanies",
            subtype: "getBizCompanies",
            companyid: companyid,
            searchtext: searchText,
            ownerEmail: "",
            companytype: "",
            pageNo: gaurd,
            perpagecount: perpagecount,
        };
        gaurd++;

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
            
            data.push(...parsedResponse.data[0]);
            respCount = parsedResponse.count;
            totalCount += Number(parsedResponse.count);
        } catch (error) {
            console.error(error);
            // Return current accumulated data on fetch error
            return {
                totalCount,
                data: data.sort((a, b) => b.Modified_Time.localeCompare(a.Modified_Time))
            } 
        }
    }

    const finalResult = {
        totalCount,
        data: data.sort((a, b) => b.Modified_Time.localeCompare(a.Modified_Time))
    };

    // 4. ASYNCHRONOUS Update Cache
    // Only cache the full, unfiltered result
    if (!isSearchActive && typeof localforage !== 'undefined') {
        try {
            const newExpiry = now + EXPIRY_DURATION_MS;
            const cacheValue = {
                data: finalResult,
                expiry: newExpiry
            };
            // 5. ASYNCHRONOUS Set Item using localforage.setItem
            await localforage.setItem(CACHE_KEY, cacheValue);
            console.log("Biz Companies cache updated in IndexedDB.");
        } catch (e) {
             console.error("Error setting cache item in LocalForage:", e);
        }
    }

    // Ensure the function always returns the correct format { totalCount, data: Array }
    return finalResult;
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