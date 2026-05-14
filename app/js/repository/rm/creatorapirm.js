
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

//   async getTargetedProjectionsData() {
//   try {
//     let allData = [];
//     let record_cursor = 0;  // Start with 0 for first page
//     let hasMore = true;

//     while (hasMore) {
//       const config = {
//         workspace_name: "flyingcolourbusinesssetups",
//         app_name:       "fc-order-management",
//         report_name:    "Copy_of_Receivable_Projection_Report",
//         criteria:       "",
//         max_records:    200,
//         record_cursor:  record_cursor,
//       };

//       const response = await ZOHO.CREATOR.DATA.getRecords(config);
//       const records = response?.data ?? [];

//       // console.log(`Cursor ${record_cursor}: fetched ${records.length} records`);

//       if (records.length > 0) {
//         allData = allData.concat(records);

//         // ✅ Use the token from response for next page, not numeric offset
//         if (records.length < 200 || !response.record_cursor) {
//           hasMore = false;
//         } else {
//           record_cursor = response.record_cursor; // ← token-based cursor
//         }
//       } else {
//         hasMore = false;
//       }
//     }

//     console.log(`getTargetedProjectionsData total: ${allData.length} records`);
//     return allData;

//   } catch (error) {
//     console.error("getTargetedProjectionsData Error:", error);
//     return [];
//   }
// }
  async getTargetedProjectionsData () {
  try {
    const now = new Date();
    // Start: 1st day of 2 months ago
    const startDate = new Date(now.getFullYear(), now.getMonth() - 2, 1);
    // End: last day of next month
    const endDate = new Date(now.getFullYear(), now.getMonth() + 2, 0);
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

    const formatDate = (date) => {
      const dd  = String(date.getDate()).padStart(2, "0");
      const mmm = months[date.getMonth()];
      const yyyy = date.getFullYear();
      return `${dd}-${mmm}-${yyyy}`;
    };

    const startStr = formatDate(startDate); 
    const endStr   = formatDate(endDate);   
   
    const criteria = `Projection_Date >= "${startStr}" && Projection_Date <= "${endStr}"`;

    console.log(`Fetching records with criteria: ${criteria}`);

    let allData = [];
    let record_cursor = 0;
    let hasMore = true;

    while (hasMore) {
      const config = {
        workspace_name: "flyingcolourbusinesssetups",
        app_name:       "fc-order-management",
        report_name:    "Copy_of_Receivable_Projection_Report",
        criteria:       criteria,
        max_records:    200,
        record_cursor:  record_cursor,
      };

      const response = await ZOHO.CREATOR.DATA.getRecords(config);
      const records = response?.data ?? [];

      console.log(`Cursor ${record_cursor}: fetched ${records.length} records`);

      if (records.length > 0) {
        allData = allData.concat(records);

        if (records.length < 200 || !response.record_cursor) {
          hasMore = false;
        } else {
          record_cursor = response.record_cursor;
        }
      } else {
        hasMore = false;
      }
    }

    console.log(`allTodayAlertData total: ${allData.length} records`);
    return allData;

  } catch (error) {
    console.error("allTodayAlertData Error:", error);
    return [];
  }
}
  async getUserInfo() {
    // --- CACHING SETUP ---
    const CACHE_KEY = 'userInfoCache';
    const EXPIRY_DURATION_MS = 700; // 2 hours in milliseconds
    const now = Date.now();

    if (typeof localforage !== 'undefined') {
        try {
            const cachedItem = await localforage.getItem(CACHE_KEY);
            if (cachedItem) {
                const { data, expiry } = cachedItem;
                if (now < expiry) {
                    console.log("Returning cached UserInfo data from IndexedDB.");
                    return data;
                } else {
                    console.warn("UserInfo cache expired. Fetching new data.");
                    await localforage.removeItem(CACHE_KEY);
                }
            }
        } catch (e) {
            console.error("Error accessing LocalForage cache. Bypassing.", e);
        }
    }
    // --- END CACHING CHECK ---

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
        // Update Cache
        if (typeof localforage !== 'undefined') {
            await localforage.setItem(CACHE_KEY, { data: result, expiry: now + EXPIRY_DURATION_MS });
            console.log("UserInfo cache updated in IndexedDB.");
        }
        return result;
      }
      if (typeof result === "string") {
        const sanitized = result.replace(/[\u0000-\u001F]/g, "");
        const parsed = JSON.parse(sanitized);
        // Update Cache
        if (typeof localforage !== 'undefined') {
            await localforage.setItem(CACHE_KEY, { data: parsed, expiry: now + EXPIRY_DURATION_MS });
            console.log("UserInfo cache updated in IndexedDB.");
        }
        return parsed;
      }
      return result;
    } catch (error) {
      console.error("getLoginUserInfo API Error:", error);
      return null;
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
    // --- CACHING SETUP ---
    const CACHE_KEY = 'companyWithoutARCache';
    const EXPIRY_DURATION_MS = 7200000; // 2 hours in milliseconds
    const now = Date.now();

    const isSearchActive = searchText || companyid;

    if (!isSearchActive && typeof localforage !== 'undefined') {
        try {
            const cachedItem = await localforage.getItem(CACHE_KEY);
            if (cachedItem) {
                const { data, expiry } = cachedItem;
                if (now < expiry) {
                    console.log("Returning cached CompanyWithoutAR data from IndexedDB.");
                    return data;
                } else {
                    console.warn("CompanyWithoutAR cache expired. Fetching new data.");
                    await localforage.removeItem(CACHE_KEY);
                }
            }
        } catch (e) {
            console.error("Error accessing LocalForage cache. Bypassing.", e);
        }
    } else if (isSearchActive) {
        console.log("Search or company ID active. Bypassing cache to get fresh results.");
    }
    // --- END CACHING CHECK ---

    let respCount = perpagecount;
    let data = [];
    let gaurd = pageno;
    let totalCount = 0;

    while(respCount == perpagecount && gaurd < 7){
        const payload = {
            apitype: "getMissingCompany",
            subtype: "getMissingCompany",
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
            return {
                totalCount,
                data: data.sort((a, b) => b.Modified_Time.localeCompare(a.Modified_Time))
            };
        }
    }

    const finalResult = {
        totalCount,
        data: data.sort((a, b) => b.Modified_Time.localeCompare(a.Modified_Time))
    };

    // Update Cache
    if (!isSearchActive && typeof localforage !== 'undefined') {
        try {
            await localforage.setItem(CACHE_KEY, {
                data: finalResult,
                expiry: now + EXPIRY_DURATION_MS
            });
            console.log("CompanyWithoutAR cache updated in IndexedDB.");
        } catch (e) {
            console.error("Error setting cache item in LocalForage:", e);
        }
    }

    return finalResult;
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

// async fetchReceivableProjection({
//   pageno = 1,
//   perpagecount = 200,
//   searchText = "",
//   companyid = "",
// } = {}) {
//   let allData = [];
//   let currentPage = pageno;
//   let totalCount = 0;
//   let hasMoreData = true;
//   const MAX_PAGES = 5; // Safety limit
  
//   console.log(`Fetching Receivable Projection data starting from page ${pageno}...`);
  
//   // Loop to fetch all pages up to MAX_PAGES
//   while (hasMoreData && currentPage < MAX_PAGES) {
//     try {
//       const payload = {
//         apitype: "getReceivableProjection",
//         pageNo: currentPage,
//         perpagecount: perpagecount,
//         searchtext: searchText,
//         companyid: companyid
//       };

//       const apiConfig = this.createApiConfig(
//         "Receivables_Manger_Centralized_End_Point",
//         payload,
//         "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
//       );
      
//       Object.freeze(apiConfig);
      
//       console.log(`Fetching page ${currentPage}...`);
//       const response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig);
      
//       // Parse the response
//       let result = response.result;
      
//       // If result is string, clean it and parse
//       if (typeof result === "string") {
//         const sanitizedData = result.replace(/[\u0000-\u001F\u007F-\u009F]/g, "").trim();
//         result = JSON.parse(sanitizedData);
//       }
      
//       // Extract data based on the actual response structure
//       let pageData = [];
//       let pageCount = 0;
      
//       if (result && result.data) {
//         if (Array.isArray(result.data) && result.data.length === 2) {
//           pageCount = parseInt(result.data[0]) || 0;
//           pageData = result.data[1] || [];
//           console.log(`Page ${currentPage}: Count=${pageCount}, Records=${pageData.length}`);
//         } else if (result.data.count !== undefined) {
//           pageCount = parseInt(result.data.count) || 0;
//           pageData = result.data.data || [];
//         } else if (Array.isArray(result.data)) {
//           pageData = result.data;
//           pageCount = pageData.length;
//         }
//       } else if (result && result.count !== undefined) {
//         pageCount = parseInt(result.count) || 0;
//         pageData = result.records || result.data || [];
//       }
      
//       // Add all data to the array (including duplicates)
//       if (pageData.length > 0) {
//         allData = allData.concat(pageData);
//         totalCount += pageData.length;
//         console.log(`Page ${currentPage}: Added ${pageData.length} records (total so far: ${totalCount})`);
//       }
      
//       // Check if we should continue (if we got less than requested, it's the last page)
//       if (pageData.length < perpagecount) {
//         hasMoreData = false;
//       }
      
//       currentPage++;
      
//     } catch (error) {
//       console.error(`Error fetching page ${currentPage}:`, error);
//       hasMoreData = false;
//     }
//   }
  
//   console.log(`Total records fetched (including duplicates): ${totalCount}`);
  
//   // Now deduplicate all records at once
//   console.log("Deduplicating records...");
  
//   // Use a Map to deduplicate records by a unique identifier
//   const uniqueRecordsMap = new Map();
//   let duplicateCount = 0;
  
//   allData.forEach(item => {
//     // Try to find a unique identifier
//     const uniqueId = item.ID || 
//                     item.id || 
//                     item.Projection_ID || 
//                     item.Projection_Id || 
//                     item.ProjectionID || 
//                     item.Record_ID || 
//                     item.RecordId || 
//                     item.record_id ||
//                     `${item.Projection_Date}_${item.Company_Name}_${item.Company?.name || ''}_${item.Service_Amount}`;
    
//     if (uniqueId) {
//       if (!uniqueRecordsMap.has(uniqueId)) {
//         uniqueRecordsMap.set(uniqueId, item);
//       } else {
//         duplicateCount++;
//       }
//     } else {
//       // If no ID found, use a combination of fields as fallback
//       const fallbackId = `${item.Projection_Date || ''}_${item.Company_Name || item.Company?.name || ''}_${item.Service_Amount || ''}_${item.Projection_Status || ''}`;
//       if (!uniqueRecordsMap.has(fallbackId)) {
//         uniqueRecordsMap.set(fallbackId, item);
//       } else {
//         duplicateCount++;
//       }
//     }
//   });
  
//   // Convert map values to array
//   let uniqueData = Array.from(uniqueRecordsMap.values());
  
//   console.log(`After deduplication: ${uniqueData.length} unique records (removed ${duplicateCount} duplicates)`);
  
//   // Log sample of first few records to see structure
//   // if (uniqueData.length > 0) {
//   //   console.log("Sample record structure:", JSON.stringify(uniqueData[0], null, 2));
//   //   console.log("Available fields in first record:", Object.keys(uniqueData[0]));
//   // }
  
//   // Sort by Modified_Time if available
//   const finalData = uniqueData.sort((a, b) => {
//     const dateA = a.Modified_Time || a.modified_time || a.Projection_Date || '';
//     const dateB = b.Modified_Time || b.modified_time || b.Projection_Date || '';
//     return dateB.localeCompare(dateA);
//   });
  
//   const finalResult = {
//     totalCount: finalData.length,
//     data: finalData,
//     count: finalData.length,
//     duplicateStats: {
//       totalFetched: totalCount,
//       uniqueRecords: finalData.length,
//       duplicatesRemoved: duplicateCount,
//       pagesFetched: currentPage - pageno
//     }
//   };
  
//   console.log(`Final Receivable Projection records: ${finalData.length} unique records`);
//   console.log(`Fetched ${currentPage - pageno} pages, removed ${duplicateCount} duplicates`);
  
//   return finalResult;
// }

// // Helper method to get unique ID from a record
// getRecordUniqueId(item) {
//   return item.ID || 
//          item.id || 
//          item.Projection_ID || 
//          item.Projection_Id || 
//          item.ProjectionID || 
//          item.Record_ID || 
//          item.RecordId || 
//          item.record_id ||
//          null;
// }


// async fetchReceivableProjection({
//   pageno = 1,
//   perpagecount = 200,
//   searchText = "",
//   companyid = "",
// } = {}) {
//   let allData = [];
//   let currentPage = pageno;
//   let totalCount = 0;
//   let hasMoreData = true;
//   const MAX_PAGES = 13;
  
//   console.log(`Fetching Receivable Projection data starting from page ${pageno}...`);
  
//   // Calculate date range for filtering
//   const today = new Date();
//   const currentYear = today.getFullYear();
//   const currentMonth = today.getMonth();
  
//   const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  
//   console.log(`Filtering: Last 2 months (${monthNames[currentMonth-2]}, ${monthNames[currentMonth-1]}) - ONLY UNPAID, Current month (${monthNames[currentMonth]}), Next month (${monthNames[currentMonth+1]})`);
  
//   while (hasMoreData && currentPage < MAX_PAGES) {
//     try {
//       const payload = {
//         apitype: "getReceivableProjection",
//         pageNo: currentPage,
//         perpagecount: perpagecount,
//         searchtext: searchText,
//         companyid: companyid
//       };

//       const apiConfig = this.createApiConfig(
//         "Receivables_Manger_Centralized_End_Point",
//         payload,
//         "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
//       );
      
//       const response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig);
      
//       let result = response.result;
      
//       if (typeof result === "string") {
//         const sanitizedData = result.replace(/[\u0000-\u001F\u007F-\u009F]/g, "").trim();
//         result = JSON.parse(sanitizedData);
//       }
      
//       let pageData = [];
      
//       if (result && result.data) {
//         if (Array.isArray(result.data) && result.data.length === 2) {
//           pageData = result.data[1] || [];
//         } else if (result.data.count !== undefined) {
//           pageData = result.data.data || [];
//         } else if (Array.isArray(result.data)) {
//           pageData = result.data;
//         }
//       } else if (result && result.count !== undefined) {
//         pageData = result.records || result.data || [];
//       }
      
//       // Filter data with special rules for last 2 months
//       const filteredPageData = pageData.filter(item => {
//         if (!item.Projection_Date) return false;
        
//         try {
//           const projectionDate = new Date(item.Projection_Date);
//           const projectionMonth = projectionDate.getMonth();
//           const projectionYear = projectionDate.getFullYear();
          
//           // Check if date is within range (last 2 months + current + next)
//           const isInRange = (
//             (projectionYear === currentYear && projectionMonth >= currentMonth - 2 && projectionMonth <= currentMonth + 1) ||
//             (projectionYear === currentYear - 1 && projectionMonth >= 11 && currentMonth === 0) ||
//             (projectionYear === currentYear + 1 && projectionMonth === 0 && currentMonth === 11)
//           );
          
//           if (!isInRange) return false;
          
//           // SPECIAL RULE: For last 2 months, only include if NOT fully paid
//           if (projectionMonth <= currentMonth - 1) {
//             // This is one of the last 2 months
            
//             // Check by Projection_Status first (most reliable)
//             if (item.Projection_Status === "Fully Paid") {
//               return false; // Exclude fully paid records
//             }
            
//             // Also check by amounts as fallback
//             const serviceAmount = parseFloat(item.Service_Amount) || 0;
//             const paidAmount = parseFloat(item.Paid_Amount) || 0;
//             const paidDiscount = parseFloat(item.Paid_Discount_Amount) || 0;
            
//             // Check if Paid_Discount_Amount equals Service_Amount (common pattern in your data)
//             if (paidDiscount >= serviceAmount - 0.01) {
//               return false; // Exclude if fully paid via discount
//             }
            
//             // Calculate total paid
//             const totalPaid = paidAmount + paidDiscount;
            
//             // Check if it's fully paid (within small tolerance)
//             if (Math.abs(serviceAmount - totalPaid) < 0.01) {
//               return false; // Exclude fully paid
//             }
            
//             // Also check if it's zero amount
//             if (serviceAmount === 0) {
//               return false; // Exclude zero amount records
//             }
//           }
          
//           // For current month and next month, include all records
//           return true;
          
//         } catch (e) {
//           console.warn("Error parsing Projection_Date:", item.Projection_Date);
//           return false;
//         }
//       });
      
//       console.log(`Page ${currentPage}: ${filteredPageData.length} records after filtering (from ${pageData.length} total)`);
      
//       if (filteredPageData.length > 0) {
//         allData = allData.concat(filteredPageData);
//         totalCount += filteredPageData.length;
//       }
      
//       if (pageData.length < perpagecount) {
//         hasMoreData = false;
//       }
      
//       currentPage++;
      
//     } catch (error) {
//       console.error(`Error fetching page ${currentPage}:`, error);
//       hasMoreData = false;
//     }
//   }
  
//   // Sort by Projection_Date
//   const finalData = allData.sort((a, b) => {
//     const dateA = a.Projection_Date || '';
//     const dateB = b.Projection_Date || '';
//     return dateA.localeCompare(dateB);
//   });
  
//   // Simple grouping by month
//   const groupedByMonth = finalData.reduce((groups, item) => {
//     if (item.Projection_Date) {
//       const date = new Date(item.Projection_Date);
//       const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
//       if (!groups[monthYear]) {
//         groups[monthYear] = [];
//       }
//       groups[monthYear].push(item);
//     }
//     return groups;
//   }, {});
  
//   const finalResult = {
//     totalCount: totalCount,
//     data: finalData,
//     groupedByMonth: groupedByMonth,
//     dateRange: {
//       lastTwoMonths: `${monthNames[currentMonth-2]} ${currentYear} - ${monthNames[currentMonth-1]} ${currentYear} (Unpaid Only)`,
//       currentMonth: `${monthNames[currentMonth]} ${currentYear}`,
//       nextMonth: `${monthNames[currentMonth+1]} ${currentYear}`
//     }
//   };
  
//   console.log(`Total Receivable Projection records after filtering: ${totalCount}`);
  
//   return finalResult;
// }

// async fetchCurrentMonthReceivables({
//   pageno = 1,
//   perpagecount = 200,
//   searchText = "",
//   companyid = "",
// } = {}) {
//   let allData = [];
//   let currentPage = pageno;
//   let totalCount = 0;
//   let hasMoreData = true;
//   const MAX_PAGES = 20;
  
//   console.log(`Fetching Current Month Receivables (payments made in same month) starting from page ${pageno}...`);
  
//   // Calculate current month date range
//   const today = new Date();
//   const currentYear = today.getFullYear();
//   const currentMonth = today.getMonth();
  
//   // First day of current month
//   const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
//   // Last day of current month
//   const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
  
//   const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  
//   console.log(`Filtering: Current month only (${monthNames[currentMonth]} ${currentYear}) - Payment must be made in same month`);
  
//   while (hasMoreData && currentPage < MAX_PAGES) {
//     try {
//       const payload = {
//         apitype: "getReceivableProjection",
//         pageNo: currentPage,
//         perpagecount: perpagecount,
//         searchtext: searchText,
//         companyid: companyid
//       };

//       const apiConfig = this.createApiConfig(
//         "Receivables_Manger_Centralized_End_Point",
//         payload,
//         "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
//       );
      
//       const response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig);
      
//       let result = response.result;
      
//       if (typeof result === "string") {
//         const sanitizedData = result.replace(/[\u0000-\u001F\u007F-\u009F]/g, "").trim();
//         result = JSON.parse(sanitizedData);
//       }
      
//       let pageData = [];
      
//       if (result && result.data) {
//         if (Array.isArray(result.data) && result.data.length === 2) {
//           pageData = result.data[1] || [];
//         } else if (result.data.count !== undefined) {
//           pageData = result.data.data || [];
//         } else if (Array.isArray(result.data)) {
//           pageData = result.data;
//         }
//       } else if (result && result.count !== undefined) {
//         pageData = result.records || result.data || [];
//       }
      
//       // Filter data for current month only with payment in same month
//       const filteredPageData = pageData.filter(item => {
//         if (!item.Projection_Date) return false;
        
//         try {
//           const projectionDate = new Date(item.Projection_Date);
//           const projectionMonth = projectionDate.getMonth();
//           const projectionYear = projectionDate.getFullYear();
          
//           // Check if projection date is in current month
//           const isCurrentMonth = (projectionYear === currentYear && projectionMonth === currentMonth);
          
//           if (!isCurrentMonth) return false;
          
//           // For current month, check if payment was made in same month
//           // Check by Projection_Status first
//           if (item.Projection_Status === "Fully Paid") {
//             // Check if payment was made this month
//             // You may need to adjust this logic based on your actual payment date field
//             // Option 1: Check if there's a Payment_Date field in current month
//             if (item.Payment_Date) {
//               const paymentDate = new Date(item.Payment_Date);
//               const paymentMonth = paymentDate.getMonth();
//               const paymentYear = paymentDate.getFullYear();
              
//               if (paymentYear === currentYear && paymentMonth === currentMonth) {
//                 return true; // Payment made in current month
//               } else {
//                 return false; // Payment made in different month
//               }
//             }
            
//             // Option 2: If no Payment_Date, check if Paid_Amount or Paid_Discount_Amount was added this month
//             // This would require additional logic based on your data structure
            
//             // For now, if no payment date field is available, include all Fully Paid records
//             // and we'll filter them out in the payment calculation
//             return true;
//           }
          
//           // If not fully paid, check if any partial payment was made this month
//           // This would require checking payment transaction records
//           // For now, include all current month records and filter in calculation
          
//           return true;
          
//         } catch (e) {
//           console.warn("Error parsing Projection_Date:", item.Projection_Date);
//           return false;
//         }
//       });
      
//       console.log(`Page ${currentPage}: ${filteredPageData.length} records after filtering (from ${pageData.length} total)`);
      
//       if (filteredPageData.length > 0) {
//         allData = allData.concat(filteredPageData);
//         totalCount += filteredPageData.length;
//       }
      
//       if (pageData.length < perpagecount) {
//         hasMoreData = false;
//       }
      
//       currentPage++;
      
//     } catch (error) {
//       console.error(`Error fetching page ${currentPage}:`, error);
//       hasMoreData = false;
//     }
//   }
  
//   // Sort by Projection_Date
//   const finalData = allData.sort((a, b) => {
//     const dateA = a.Projection_Date || '';
//     const dateB = b.Projection_Date || '';
//     return dateA.localeCompare(dateB);
//   });
  
//   // Calculate payment statistics for current month
//   const paymentStats = finalData.reduce((stats, item) => {
//     const serviceAmount = parseFloat(item.Service_Amount) || 0;
//     const paidAmount = parseFloat(item.Paid_Amount) || 0;
//     const paidDiscount = parseFloat(item.Paid_Discount_Amount) || 0;
    
//     stats.totalProjected += serviceAmount;
    
//     // Check if payment was made in current month
//     // You'll need to implement this logic based on your actual payment tracking
//     // For now, we'll use a simple approach:
//     if (item.Projection_Status === "Fully Paid") {
//       stats.totalPaidThisMonth += paidAmount + paidDiscount;
//       stats.fullyPaidCount++;
      
//       // Track payment methods if available
//       if (item.Payment_Method) {
//         stats.paymentMethods[item.Payment_Method] = (stats.paymentMethods[item.Payment_Method] || 0) + 1;
//       }
//     } else if (item.Projection_Status === "Partially Paid") {
//       // For partially paid, we need to know if payment was made this month
//       // This would require additional logic
//       stats.partiallyPaidCount++;
//     } else {
//       stats.unpaidCount++;
//     }
    
//     return stats;
//   }, {
//     totalProjected: 0,
//     totalPaidThisMonth: 0,
//     fullyPaidCount: 0,
//     partiallyPaidCount: 0,
//     unpaidCount: 0,
//     paymentMethods: {}
//   });
  
//   const finalResult = {
//     totalCount: totalCount,
//     data: finalData,
//     summary: {
//       month: monthNames[currentMonth],
//       year: currentYear,
//       dateRange: {
//         start: firstDayOfMonth.toISOString().split('T')[0],
//         end: lastDayOfMonth.toISOString().split('T')[0]
//       },
//       paymentStats: paymentStats,
//       projectedAmount: paymentStats.totalProjected,
//       paidAmountThisMonth: paymentStats.totalPaidThisMonth,
//       collectionRate: paymentStats.totalProjected > 0 
//         ? ((paymentStats.totalPaidThisMonth / paymentStats.totalProjected) * 100).toFixed(2) 
//         : 0,
//       statusBreakdown: {
//         fullyPaid: paymentStats.fullyPaidCount,
//         partiallyPaid: paymentStats.partiallyPaidCount,
//         unpaid: paymentStats.unpaidCount
//       }
//     }
//   };
  
//   console.log(`Total Current Month Receivables: ${totalCount} records`);
//   console.log(`Projected Amount: ${paymentStats.totalProjected}`);
//   console.log(`Paid This Month: ${paymentStats.totalPaidThisMonth}`);
//   console.log(`Collection Rate: ${finalResult.summary.collectionRate}%`);
  
//   return finalResult;
// }

// async fetchReceivableProjection({
//   pageno = 1,
//   perpagecount = 200,
//   searchText = "",
//   companyid = "",
// } = {}) {

//   let allData = [];
//   let currentPage = pageno;
//   let hasMoreData = true;

//   const today = new Date();
//   const year = today.getFullYear();
//   const month = today.getMonth();

//   const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

//   /* ---------------- DATE RANGES ---------------- */

//   const lastTwoStart = new Date(year, month - 2, 1);
//   const lastTwoEnd = new Date(year, month, 0);

//   const currentStart = new Date(year, month, 1);
//   const currentEnd = new Date(year, month + 1, 0);

//   const nextStart = new Date(year, month + 1, 1);
//   const nextEnd = new Date(year, month + 2, 0);

//   console.log(`Filtering months: 
//   ${monthNames[month-2]}, ${monthNames[month-1]} (unpaid only),
//   ${monthNames[month]} (current),
//   ${monthNames[month+1]} (next)`);

//   /* ---------------- FETCH LOOP ---------------- */

//   while (hasMoreData) {

//     const payload = {
//       apitype: "getReceivableProjection",
//       pageNo: currentPage,
//       perpagecount,
//       searchtext: searchText,
//       companyid
//     };

//     const apiConfig = this.createApiConfig(
//       "Receivables_Manger_Centralized_End_Point",
//       payload,
//       "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
//     );

//     const response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig);

//     let result = response.result;

//     if (typeof result === "string") {
//       result = JSON.parse(result.replace(/[\u0000-\u001F\u007F-\u009F]/g, "").trim());
//     }

//     const pageData = result && result?.data?.[1] || [];

//     /* ---------------- FILTER ---------------- */

//     const filtered = pageData && pageData?.filter(item => {

//       if (!item.Projection_Date) return false;

//       const d = new Date(item.Projection_Date);

//       const service = Number(item.Service_Amount) || 0;
//       const paid = Number(item.Paid_Amount) || 0;
//       const discount = Number(item.Paid_Discount_Amount) || 0;

//       const outstanding = service - (paid + discount);

//       if (d >= lastTwoStart && d <= lastTwoEnd) {
//         return outstanding > 0;
//       }

//       if (d >= currentStart && d <= currentEnd) {
//         return true;
//       }

//       if (d >= nextStart && d <= nextEnd) {
//         return true;
//       }

//       return false;

//     });

//     allData.push(...filtered);

//     if (pageData.length < perpagecount) {
//       hasMoreData = false;
//     }

//     currentPage++;
//   }

//   /* ---------------- SORT ---------------- */

//   allData.sort((a,b)=> new Date(a.Projection_Date) - new Date(b.Projection_Date));

//   /* ---------------- GROUP BY MONTH ---------------- */

//   const grouped = {};

//   allData.forEach(item => {

//     const d = new Date(item.Projection_Date);
//     const key = `${monthNames[d.getMonth()]} ${d.getFullYear()}`;

//     const service = Number(item.Service_Amount) || 0;
//     const paid = Number(item.Paid_Amount) || 0;
//     const discount = Number(item.Paid_Discount_Amount) || 0;

//     const outstanding = service - (paid + discount);

//     if (!grouped[key]) {
//       grouped[key] = {
//         records: [],
//         totalService: 0,
//         totalOutstanding: 0
//       };
//     }

//     grouped[key].records.push(item);
//     grouped[key].totalService += service;
//     grouped[key].totalOutstanding += outstanding;

//   });

//   /* ---------------- SUMMARY ---------------- */

//   const summary = {
//     lastTwoMonthsOutstanding: 0,
//     currentMonthTotal: 0,
//     nextMonthTotal: 0
//   };

//   Object.entries(grouped).forEach(([monthKey, data]) => {

//     const m = monthNames.indexOf(monthKey.split(" ")[0]);

//     if (m < month) {
//       summary.lastTwoMonthsOutstanding += data.totalOutstanding;
//     }
//     else if (m === month) {
//       summary.currentMonthTotal += data.totalService;
//     }
//     else if (m === month + 1) {
//       summary.nextMonthTotal += data.totalService;
//     }

//   });

//   return {
//     totalCount: allData.length,
//     data: allData,
//     groupedByMonth: grouped,
//     summary
//   };
// }

// async fetchReceivableProjection({
//   pageno = 1,
//   perpagecount = 200,
//   searchText = "",
//   companyid = "",
// } = {}) {
//   let allData = [];
//   let currentPage = pageno;
//   let totalCount = 0;
//   let hasMoreData = true;
//   const MAX_PAGES = 75;
  
//   console.log(`Fetching Receivable Projection data starting from page ${pageno}...`);
  
//   // Use a Map to deduplicate records by a unique identifier
//   const uniqueRecordsMap = new Map();
  
//   // Calculate date range for filtering
//   const today = new Date();
//   const currentYear = today.getFullYear();
//   const currentMonth = today.getMonth();
  
//   const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  
//   console.log(`Filtering: Last 2 months (${monthNames[currentMonth-2]}, ${monthNames[currentMonth-1]}) - ONLY UNPAID, Current month (${monthNames[currentMonth]}), Next month (${monthNames[currentMonth+1]})`);
  
//   while (hasMoreData && currentPage < MAX_PAGES) {
//     try {
//       const payload = {
//         apitype: "getReceivableProjection",
//         pageNo: currentPage,
//         perpagecount: perpagecount,
//         searchtext: searchText,
//         companyid: companyid
//       };

//       const apiConfig = this.createApiConfig(
//         "Receivables_Manger_Centralized_End_Point",
//         payload,
//         "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
//       );
      
//       const response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig);
      
//       let result = response.result;
      
//       if (typeof result === "string") {
//         const sanitizedData = result.replace(/[\u0000-\u001F\u007F-\u009F]/g, "").trim();
//         result = JSON.parse(sanitizedData);
//       }
      
//       let pageData = [];
      
//       if (result && result.data) {
//         if (Array.isArray(result.data) && result.data.length === 2) {
//           pageData = result.data[1] || [];
//         } else if (result.data.count !== undefined) {
//           pageData = result.data.data || [];
//         } else if (Array.isArray(result.data)) {
//           pageData = result.data;
//         }
//       } else if (result && result.count !== undefined) {
//         pageData = result.records || result.data || [];
//       }
      
//       // Log the first few records to see structure
//       if (currentPage === pageno && pageData.length > 0) {
//         console.log("Sample record structure:", JSON.stringify(pageData[0], null, 2));
//       }
      
//       // Filter data with special rules for last 2 months
//       const filteredPageData = pageData.filter(item => {
//         if (!item.Projection_Date) return false;
        
//         try {
//           const projectionDate = new Date(item.Projection_Date);
//           const projectionMonth = projectionDate.getMonth();
//           const projectionYear = projectionDate.getFullYear();
          
//           // Check if date is within range (last 2 months + current + next)
//           const isInRange = (
//             (projectionYear === currentYear && projectionMonth >= currentMonth - 2 && projectionMonth <= currentMonth + 1) ||
//             (projectionYear === currentYear - 1 && projectionMonth >= 11 && currentMonth === 0) ||
//             (projectionYear === currentYear + 1 && projectionMonth === 0 && currentMonth === 11)
//           );
          
//           if (!isInRange) return false;
          
//           // SPECIAL RULE: For last 2 months, only include if NOT fully paid
//           if (projectionMonth <= currentMonth - 1) {
//             // This is one of the last 2 months
            
//             // Check by Projection_Status first (most reliable)
//             if (item.Projection_Status === "Fully Paid") {
//               return false; // Exclude fully paid records
//             }
            
//             // Also check by amounts as fallback
//             const serviceAmount = parseFloat(item.Service_Amount) || 0;
//             const paidAmount = parseFloat(item.Paid_Amount) || 0;
//             const paidDiscount = parseFloat(item.Paid_Discount_Amount) || 0;
            
//             // Check if Paid_Discount_Amount equals Service_Amount (common pattern in your data)
//             if (paidDiscount >= serviceAmount - 0.01) {
//               return false; // Exclude if fully paid via discount
//             }
            
//             // Calculate total paid
//             const totalPaid = paidAmount + paidDiscount;
            
//             // Check if it's fully paid (within small tolerance)
//             if (Math.abs(serviceAmount - totalPaid) < 0.01) {
//               return false; // Exclude fully paid
//             }
            
//             // Also check if it's zero amount
//             if (serviceAmount === 0) {
//               return false; // Exclude zero amount records
//             }
//           }
          
//           // For current month and next month, include all records
//           return true;
          
//         } catch (e) {
//           console.warn("Error parsing Projection_Date:", item.Projection_Date);
//           return false;
//         }
//       });
      
//       console.log(`Page ${currentPage}: ${filteredPageData.length} records after filtering (from ${pageData.length} total)`);
      
//       // Add to map with deduplication
//       let newRecordsCount = 0;
//       filteredPageData.forEach(item => {
//         // Try to find a unique identifier - from your screenshot it looks like there's a Projection ID
//         // Let's use multiple possible ID fields
//         const uniqueId = item.ID || item.Projection_ID || item.Projection_Id || 
//                          item.ProjectionID || item.Record_ID || item.RecordId || 
//                          `${item.Projection_Date}_${item.Company_Name}_${item.Service_Amount}`;
        
//         if (uniqueId && !uniqueRecordsMap.has(uniqueId)) {
//           uniqueRecordsMap.set(uniqueId, item);
//           newRecordsCount++;
//         } else if (!uniqueId) {
//           // If no ID found, use a combination of fields as fallback
//           const fallbackId = `${item.Projection_Date}_${item.Company_Name || ''}_${item.Service_Amount || ''}_${item.Projection_Status || ''}`;
//           if (!uniqueRecordsMap.has(fallbackId)) {
//             uniqueRecordsMap.set(fallbackId, item);
//             newRecordsCount++;
//           }
//         }
//       });
      
//       console.log(`Page ${currentPage}: Added ${newRecordsCount} new unique records`);
      
//       // Update total count with unique records count
//       totalCount = uniqueRecordsMap.size;
      
//       if (pageData.length < perpagecount) {
//         hasMoreData = false;
//       }
      
//       currentPage++;
      
//     } catch (error) {
//       console.error(`Error fetching page ${currentPage}:`, error);
//       hasMoreData = false;
//     }
//   }
  
//   // Convert map values to array
//   let uniqueData = Array.from(uniqueRecordsMap.values());
  
//   // Sort by Projection_Date
//   const finalData = uniqueData.sort((a, b) => {
//     const dateA = a.Projection_Date || '';
//     const dateB = b.Projection_Date || '';
//     return dateA.localeCompare(dateB);
//   });
  
//   console.log(`Total unique records after deduplication: ${finalData.length}`);
//   console.log(`Removed ${uniqueRecordsMap.size - finalData.length} duplicate records`);
  
//   // Simple grouping by month
//   const groupedByMonth = finalData.reduce((groups, item) => {
//     if (item.Projection_Date) {
//       const date = new Date(item.Projection_Date);
//       const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
//       if (!groups[monthYear]) {
//         groups[monthYear] = [];
//       }
//       groups[monthYear].push(item);
//     }
//     return groups;
//   }, {});
  
//   const finalResult = {
//     totalCount: finalData.length,
//     data: finalData,
//     groupedByMonth: groupedByMonth,
//     dateRange: {
//       lastTwoMonths: `${monthNames[currentMonth-2]} ${currentYear} - ${monthNames[currentMonth-1]} ${currentYear} (Unpaid Only)`,
//       currentMonth: `${monthNames[currentMonth]} ${currentYear}`,
//       nextMonth: `${monthNames[currentMonth+1]} ${currentYear}`
//     },
//     deduplicationStats: {
//       originalCount: uniqueRecordsMap.size,
//       finalCount: finalData.length,
//       duplicatesRemoved: uniqueRecordsMap.size - finalData.length
//     }
//   };
  
//   console.log(`Final Receivable Projection records after filtering and deduplication: ${finalData.length}`);
  
//   return finalResult;
// }

// async fetchCurrentMonthReceivables({
//   pageno = 1,
//   perpagecount = 200,
//   searchText = "",
//   companyid = "",
// } = {}) {
//   let allData = [];
//   let currentPage = pageno;
//   let totalCount = 0;
//   let hasMoreData = true;
//   const MAX_PAGES = 75;
  
//   console.log(`Fetching Current Month Receivables (payments made in same month) starting from page ${pageno}...`);
  
//   // Use a Map to deduplicate records
//   const uniqueRecordsMap = new Map();
  
//   // Calculate current month date range
//   const today = new Date();
//   const currentYear = today.getFullYear();
//   const currentMonth = today.getMonth();
  
//   // First day of current month
//   const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
//   // Last day of current month
//   const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
  
//   const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  
//   console.log(`Filtering: Current month only (${monthNames[currentMonth]} ${currentYear}) - Payment must be made in same month`);
  
//   while (hasMoreData && currentPage < MAX_PAGES) {
//     try {
//       const payload = {
//         apitype: "getReceivableProjection",
//         pageNo: currentPage,
//         perpagecount: perpagecount,
//         searchtext: searchText,
//         companyid: companyid
//       };

//       const apiConfig = this.createApiConfig(
//         "Receivables_Manger_Centralized_End_Point",
//         payload,
//         "public_key=DgjMuAXBYneR8JtzUb6t2pWB0"
//       );
      
//       const response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig);
      
//       let result = response.result;
      
//       if (typeof result === "string") {
//         const sanitizedData = result.replace(/[\u0000-\u001F\u007F-\u009F]/g, "").trim();
//         result = JSON.parse(sanitizedData);
//       }
      
//       let pageData = [];
      
//       if (result && result.data) {
//         if (Array.isArray(result.data) && result.data.length === 2) {
//           pageData = result.data[1] || [];
//         } else if (result.data.count !== undefined) {
//           pageData = result.data.data || [];
//         } else if (Array.isArray(result.data)) {
//           pageData = result.data;
//         }
//       } else if (result && result.count !== undefined) {
//         pageData = result.records || result.data || [];
//       }
      
//       // Filter data for current month only with payment in same month
//       const filteredPageData = pageData.filter(item => {
//         if (!item.Projection_Date) return false;
        
//         try {
//           const projectionDate = new Date(item.Projection_Date);
//           const projectionMonth = projectionDate.getMonth();
//           const projectionYear = projectionDate.getFullYear();
          
//           // Check if projection date is in current month
//           const isCurrentMonth = (projectionYear === currentYear && projectionMonth === currentMonth);
          
//           if (!isCurrentMonth) return false;
          
//           // For current month, check if payment was made in same month
//           // Check by Projection_Status first
//           if (item.Projection_Status === "Fully Paid") {
//             // Check if payment was made this month
//             // You may need to adjust this logic based on your actual payment date field
//             // Option 1: Check if there's a Payment_Date field in current month
//             if (item.Payment_Date) {
//               const paymentDate = new Date(item.Payment_Date);
//               const paymentMonth = paymentDate.getMonth();
//               const paymentYear = paymentDate.getFullYear();
              
//               if (paymentYear === currentYear && paymentMonth === currentMonth) {
//                 return true; // Payment made in current month
//               } else {
//                 return false; // Payment made in different month
//               }
//             }
            
//             // Option 2: If no Payment_Date, check if Paid_Amount or Paid_Discount_Amount was added this month
//             // This would require additional logic based on your data structure
            
//             // For now, if no payment date field is available, include all Fully Paid records
//             // and we'll filter them out in the payment calculation
//             return true;
//           }
          
//           // If not fully paid, check if any partial payment was made this month
//           // This would require checking payment transaction records
//           // For now, include all current month records and filter in calculation
          
//           return true;
          
//         } catch (e) {
//           console.warn("Error parsing Projection_Date:", item.Projection_Date);
//           return false;
//         }
//       });
      
//       console.log(`Page ${currentPage}: ${filteredPageData.length} records after filtering (from ${pageData.length} total)`);
      
//       // Add to map with deduplication
//       let newRecordsCount = 0;
//       filteredPageData.forEach(item => {
//         // Try to find a unique identifier
//         const uniqueId = item.ID || item.Projection_ID || item.Projection_Id || 
//                          item.ProjectionID || item.Record_ID || item.RecordId || 
//                          `${item.Projection_Date}_${item.Company_Name}_${item.Service_Amount}`;
        
//         if (uniqueId && !uniqueRecordsMap.has(uniqueId)) {
//           uniqueRecordsMap.set(uniqueId, item);
//           newRecordsCount++;
//         } else if (!uniqueId) {
//           // If no ID found, use a combination of fields as fallback
//           const fallbackId = `${item.Projection_Date}_${item.Company_Name || ''}_${item.Service_Amount || ''}_${item.Projection_Status || ''}`;
//           if (!uniqueRecordsMap.has(fallbackId)) {
//             uniqueRecordsMap.set(fallbackId, item);
//             newRecordsCount++;
//           }
//         }
//       });
      
//       console.log(`Page ${currentPage}: Added ${newRecordsCount} new unique records`);
      
//       if (pageData.length < perpagecount) {
//         hasMoreData = false;
//       }
      
//       currentPage++;
      
//     } catch (error) {
//       console.error(`Error fetching page ${currentPage}:`, error);
//       hasMoreData = false;
//     }
//   }
  
//   // Convert map values to array
//   let uniqueData = Array.from(uniqueRecordsMap.values());
  
//   // Sort by Projection_Date
//   const finalData = uniqueData.sort((a, b) => {
//     const dateA = a.Projection_Date || '';
//     const dateB = b.Projection_Date || '';
//     return dateA.localeCompare(dateB);
//   });
  
//   console.log(`Total unique records after deduplication: ${finalData.length}`);
  
//   // Calculate payment statistics for current month
//   const paymentStats = finalData.reduce((stats, item) => {
//     const serviceAmount = parseFloat(item.Service_Amount) || 0;
//     const paidAmount = parseFloat(item.Paid_Amount) || 0;
//     const paidDiscount = parseFloat(item.Paid_Discount_Amount) || 0;
    
//     stats.totalProjected += serviceAmount;
    
//     // Check if payment was made in current month
//     // You'll need to implement this logic based on your actual payment tracking
//     // For now, we'll use a simple approach:
//     if (item.Projection_Status === "Fully Paid") {
//       stats.totalPaidThisMonth += paidAmount + paidDiscount;
//       stats.fullyPaidCount++;
      
//       // Track payment methods if available
//       if (item.Payment_Method) {
//         stats.paymentMethods[item.Payment_Method] = (stats.paymentMethods[item.Payment_Method] || 0) + 1;
//       }
//     } else if (item.Projection_Status === "Partially Paid") {
//       // For partially paid, we need to know if payment was made this month
//       // This would require additional logic
//       stats.partiallyPaidCount++;
//     } else {
//       stats.unpaidCount++;
//     }
    
//     return stats;
//   }, {
//     totalProjected: 0,
//     totalPaidThisMonth: 0,
//     fullyPaidCount: 0,
//     partiallyPaidCount: 0,
//     unpaidCount: 0,
//     paymentMethods: {}
//   });
  
//   const finalResult = {
//     totalCount: finalData.length,
//     data: finalData,
//     summary: {
//       month: monthNames[currentMonth],
//       year: currentYear,
//       dateRange: {
//         start: firstDayOfMonth.toISOString().split('T')[0],
//         end: lastDayOfMonth.toISOString().split('T')[0]
//       },
//       paymentStats: paymentStats,
//       projectedAmount: paymentStats.totalProjected,
//       paidAmountThisMonth: paymentStats.totalPaidThisMonth,
//       collectionRate: paymentStats.totalProjected > 0 
//         ? ((paymentStats.totalPaidThisMonth / paymentStats.totalProjected) * 100).toFixed(2) 
//         : 0,
//       statusBreakdown: {
//         fullyPaid: paymentStats.fullyPaidCount,
//         partiallyPaid: paymentStats.partiallyPaidCount,
//         unpaid: paymentStats.unpaidCount
//       }
//     },
//     deduplicationStats: {
//       originalCount: uniqueRecordsMap.size,
//       finalCount: finalData.length,
//       duplicatesRemoved: uniqueRecordsMap.size - finalData.length
//     }
//   };
  
//   console.log(`Total Current Month Receivables after deduplication: ${finalData.length} records`);
//   console.log(`Projected Amount: ${paymentStats.totalProjected}`);
//   console.log(`Paid This Month: ${paymentStats.totalPaidThisMonth}`);
//   console.log(`Collection Rate: ${finalResult.summary.collectionRate}%`);
  
//   return finalResult;
// }

async getTaxCompanies({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
  }) {
    // --- CACHING SETUP ---
    const CACHE_KEY = 'taxCompaniesCache';
    const EXPIRY_DURATION_MS = 7200000; // 2 hours in milliseconds
    const now = Date.now();

    const isSearchActive = searchText || companyid;

    if (!isSearchActive && typeof localforage !== 'undefined') {
        try {
            const cachedItem = await localforage.getItem(CACHE_KEY);
            if (cachedItem) {
                const { data, expiry } = cachedItem;
                if (now < expiry) {
                    console.log("Returning cached Tax Companies data from IndexedDB.");
                    return data;
                } else {
                    console.warn("Tax Companies cache expired. Fetching new data.");
                    await localforage.removeItem(CACHE_KEY);
                }
            }
        } catch (e) {
            console.error("Error accessing LocalForage cache. Bypassing.", e);
        }
    } else if (isSearchActive) {
        console.log("Search or company ID active. Bypassing cache to get fresh results.");
    }
    // --- END CACHING CHECK ---

    let respCount = perpagecount;
    let data = [];
    let gaurd = pageno;
    let totalCount = 0;

    while(respCount == perpagecount && gaurd < 7){
        const payload = {
            apitype: "getTaxCompanies",
            subtype: "getCompanies",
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
            return {
                totalCount,
                data: data.sort((a, b) => b.Modified_Time.localeCompare(a.Modified_Time))
            };
        }
    }

    const finalResult = {
        totalCount,
        data: data.sort((a, b) => b.Modified_Time.localeCompare(a.Modified_Time))
    };

    // Update Cache
    if (!isSearchActive && typeof localforage !== 'undefined') {
        try {
            await localforage.setItem(CACHE_KEY, {
                data: finalResult,
                expiry: now + EXPIRY_DURATION_MS
            });
            console.log("Tax Companies cache updated in IndexedDB.");
        } catch (e) {
            console.error("Error setting cache item in LocalForage:", e);
        }
    }

    return finalResult;
  }
    async getBizExpired45Companies({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
  }) {
    // --- CACHING SETUP ---
    const CACHE_KEY = 'bizExpired45Cache';
    const EXPIRY_DURATION_MS = 7200000; // 2 hours in milliseconds
    const now = Date.now();

    const isSearchActive = searchText || companyid;

    if (!isSearchActive && typeof localforage !== 'undefined') {
        try {
            const cachedItem = await localforage.getItem(CACHE_KEY);
            if (cachedItem) {
                const { data, expiry } = cachedItem;
                if (now < expiry) {
                    console.log("Returning cached BizExpired45 data from IndexedDB.");
                    return data;
                } else {
                    console.warn("BizExpired45 cache expired. Fetching new data.");
                    await localforage.removeItem(CACHE_KEY);
                }
            }
        } catch (e) {
            console.error("Error accessing LocalForage cache. Bypassing.", e);
        }
    } else if (isSearchActive) {
        console.log("Search or company ID active. Bypassing cache to get fresh results.");
    }
    // --- END CACHING CHECK ---

    let respCount = perpagecount;
    let data = [];
    let gaurd = pageno;
    let totalCount = 0;

    while(respCount == perpagecount && gaurd < 7){
        const payload = {
            apitype: "getBizExpired45Companies",
            subtype: "getCompnies",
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
            return {
                totalCount,
                data: data.sort((a, b) => b.Modified_Time.localeCompare(a.Modified_Time))
            };
        }
    }

    const finalResult = {
        totalCount,
        data: data.sort((a, b) => b.Modified_Time.localeCompare(a.Modified_Time))
    };

    // Update Cache
    if (!isSearchActive && typeof localforage !== 'undefined') {
        try {
            await localforage.setItem(CACHE_KEY, {
                data: finalResult,
                expiry: now + EXPIRY_DURATION_MS
            });
            console.log("BizExpired45 cache updated in IndexedDB.");
        } catch (e) {
            console.error("Error setting cache item in LocalForage:", e);
        }
    }

    return finalResult;
  }
  
    

 async getCompanyWithoutExpiry({
    pageno,
    perpagecount,
    searchText = "",
    companyid = "",
  }) {
    // --- CACHING SETUP ---
    const CACHE_KEY = 'companyWithoutExpiryCache';
    const EXPIRY_DURATION_MS = 7200000; // 2 hours in milliseconds
    const now = Date.now();

    const isSearchActive = searchText || companyid;

    if (!isSearchActive && typeof localforage !== 'undefined') {
        try {
            const cachedItem = await localforage.getItem(CACHE_KEY);
            if (cachedItem) {
                const { data, expiry } = cachedItem;
                if (now < expiry) {
                    console.log("Returning cached CompanyWithoutExpiry data from IndexedDB.");
                    return data;
                } else {
                    console.warn("CompanyWithoutExpiry cache expired. Fetching new data.");
                    await localforage.removeItem(CACHE_KEY);
                }
            }
        } catch (e) {
            console.error("Error accessing LocalForage cache. Bypassing.", e);
        }
    } else if (isSearchActive) {
        console.log("Search or company ID active. Bypassing cache to get fresh results.");
    }
    // --- END CACHING CHECK ---

    let respCount = perpagecount;
    let data = [];
    let gaurd = pageno;
    let totalCount = 0;

    while(respCount == perpagecount && gaurd < 7){
        const payload = {
            apitype: "getCompanyWithoutExpiry",
            subtype: "getCompnies",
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
            const sanitizedData = response.result
                .replace(/[\u0000-\u001F\u007F-\u009F]/g, "")
                .trim();
            const parsedResponse = JSON.parse(sanitizedData);

            data.push(...parsedResponse.data[0]);
            respCount = parsedResponse.count;
            totalCount += Number(parsedResponse.count);
        } catch (error) {
            console.error(error);
            continue;
        }
    }

    const finalResult = {
        totalCount,
        data: data.sort((a, b) => b.Modified_Time.localeCompare(a.Modified_Time))
    };

    // Update Cache
    if (!isSearchActive && typeof localforage !== 'undefined') {
        try {
            await localforage.setItem(CACHE_KEY, {
                data: finalResult,
                expiry: now + EXPIRY_DURATION_MS
            });
            console.log("CompanyWithoutExpiry cache updated in IndexedDB.");
        } catch (e) {
            console.error("Error setting cache item in LocalForage:", e);
        }
    }

    return finalResult;
  }

  async getaggridfilterlist(pageno, perpagecount, searchText) {
    // --- CACHING SETUP ---
    const CACHE_KEY = 'aggridFilterListCache';
    const EXPIRY_DURATION_MS = 172800000; // 2 days in milliseconds
    const now = Date.now();

    if (typeof localforage !== 'undefined') {
        try {
            const cachedItem = await localforage.getItem(CACHE_KEY);
            if (cachedItem) {
                const { data, expiry } = cachedItem;
                if (now < expiry) {
                    console.log("Returning cached filter list from IndexedDB.");
                    return data;
                } else {
                    console.warn("Filter list cache expired. Fetching new data.");
                    await localforage.removeItem(CACHE_KEY);
                }
            }
        } catch (e) {
            console.error("Error accessing LocalForage cache. Bypassing.", e);
        }
    }
    // --- END CACHING CHECK ---

    const payload = {
      apitype: "aggridfn",
      subtype: "getfilterlist",
      pageNo: pageno,
      perpagecount: perpagecount,
      searchtext: searchText,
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
      let response = await ZOHO.CREATOR.DATA.invokeCustomApi(apiConfig);
      const parsedResponse = JSON.parse(response.result);
      const result = {
        data: parsedResponse.data
      };

      // Update Cache
      if (typeof localforage !== 'undefined') {
          await localforage.setItem(CACHE_KEY, { data: result, expiry: now + EXPIRY_DURATION_MS });
          console.log("Filter list cache updated in IndexedDB.");
      }

      return result;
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
      // Invalidate filter cache on create
      if (typeof localforage !== 'undefined') {
          await localforage.removeItem('aggridFilterListCache');
      }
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
      // Invalidate filter cache on delete
      if (typeof localforage !== 'undefined') {
          await localforage.removeItem('aggridFilterListCache');
      }
      return data;
    } catch (error) {
      console.error(error);
    }
    return [];
  }

  

 

}