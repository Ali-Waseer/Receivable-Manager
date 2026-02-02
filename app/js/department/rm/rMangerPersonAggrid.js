class RMAggrid {
  constructor() {
    this.rowdata = [];
    this.RMApi = new RMApi();

    this.customFilterAggridCount = new customFilterAggridCount();
    this.followupFields = "id,Follow_Up,Owner.first_name,Owner.last_name,Company_Id, Company, Due_Date, Follow_Up_Type,Status,Modified_Time,Owner.profile.name,Owner.email,Comments,Owner,Created_By.first_name,Created_By.last_name,Created_By,Created_Time,Modified_By.first_name,Modified_By.last_name,Modified_By";

    this.mcmDao = new rmDao();
  }
  async intializeAggrid(tabName, TopView, cmpid) {
    console.log(tabName, cmpid);
    await sleep(1500);
    const el = document.querySelector("loading-spinner");

    // Show the loading overlay
    window.gridApi.showLoadingOverlay();
    this.initialzeGridtopPagination();
    let params = {
      pageno: window.currentpage,
      perpagecount: 200,
      searchText: "",
    };


    //     if (tabName === "BIZ-SETUP-COMPANIES" && !TopView) {
    //       params = {
    //         ...params,
    //         perpagecount: 2000,

    //       }
    //       this.columnDefs = columnDefsForBiZCompanis;
    //       try {
    //         let data = await this.RMApi.getBizCompanies(params);
    //         const userInfo = await this.RMApi.getUserInfo();
    //         if (!userInfo) {
    //           console.error("User info not loaded");
    //           return;
    //         }
    //         console.log("BizSetup", data);
    //         console.log("User Info:", userInfo);

    // // Check if user has "Receivable Manager Head" or "Receivable Manager" role
    // if (userInfo.Role === "Receivable Manager Head" || userInfo.Role === "Receivable Manager") {
    //     // For Receivable Manager Head: return all data
    //     if (userInfo.Role === "Receivable Manager Head") {
    //         const unfilteredData = data?.data || [];
    //         console.log("Returning unfiltered data for Receivable Manager Head");
    //         // Use unfilteredData as needed
    //     } 
    //     // For Receivable Manager: filter based on CRM_Record_ID
    //     else {
    //         const filteredData = data?.data?.filter(item => {
    //             if (item.Receivable_Manager && item.Receivable_Manager.id) {
    //                 return item.Receivable_Manager.id === userInfo.CRM_Record_ID;
    //             }
    //             return false;
    //         });
    //         console.log(`Filtered data for ${userInfo.Role}`);
    //         // Use filteredData as needed
    //     }
    // } else {
    //     // Handle other roles or default behavior
    //     console.log("User role not recognized");
    // }
    //         // Store the server-side count
    //         window.totalrow = filteredData.count;
    //         // Convert data to grid data (JSON to Object)
    //         this.rowdata = this.mcmDao.converttoGrdiData(filteredData);

    //         window.gridApi?.setGridOption("rowData", this.rowdata);

    //         initialzeSystemDefaultGridFilterForBizCompanis(this.getgridFiltercout.bind(this));
    //         window.gridApi?.setGridOption("columnDefs", this.columnDefs);

    //         window.gridApi?.hideOverlay();
    //         el.hide();

    //         this.intializepaginationstatussDetails();
    //         this.initializesavedFilters();
    //       }
    //       catch (error) {
    //         console.log(error);
    //       }
    //     }
    if (tabName === "BIZ-SETUP-COMPANIES" && !TopView) {
      params = {
        ...params,
        perpagecount: 2000,
      }
      this.columnDefs = columnDefsForBiZCompanis;
      try {
        let data = await this.RMApi.getBizCompanies(params);
        const userInfo = await this.RMApi.getUserInfo();
        if (!userInfo) {
          console.error("User info not loaded");
          return;
        }
        console.log("BizSetup", data);
        console.log("User Info:", userInfo);

        let filteredData;
        // Check if user has "Receivable Manager Head" or "Receivable Manager" role
        if (userInfo.Role === "Receivable Manager Head" || userInfo.Role === "Receivable Manager") {
          // For Receivable Manager Head: return all data
          if (userInfo.Role === "Receivable Manager Head") {
            filteredData = {
              ...data,
              data: data?.data || [],
              count: data?.count || 0
            };
            console.log("Returning unfiltered data for Receivable Manager Head", filteredData);
          }
          // For Receivable Manager: filter based on CRM_Record_ID
          else {
            const filteredItems = data?.data?.filter(item => {
              if (item.Receivable_Manager && item.Receivable_Manager.id) {
                return item.Receivable_Manager.id === userInfo.CRM_Record_ID;
              }
              return false;
            }) || [];

            filteredData = {
              ...data,
              data: filteredItems,
              count: filteredItems.length
            };
            console.log(`Filtered data for ${userInfo.Role}`);
          }
        } else {
          // Handle other roles - return all data or no data based on your requirement
          console.log("User role not recognized, returning all data");
          filteredData = data;
        }

        // Store the server-side count
        window.totalrow = filteredData.count;
        // Convert data to grid data (JSON to Object)
        this.rowdata = this.mcmDao.converttoGrdiData(filteredData.data);

        window.gridApi?.setGridOption("rowData", this.rowdata);

        initialzeSystemDefaultGridFilterForBizCompanis(this.getgridFiltercout.bind(this));
        window.gridApi?.setGridOption("columnDefs", this.columnDefs);

        window.gridApi?.hideOverlay();
        el.hide();

        this.intializepaginationstatussDetails();
        this.initializesavedFilters();
      }
      catch (error) {
        console.log(error);
      }
    }
 else if (tabName === "No-Future-Alerts" && !TopView) {
  params = {
    ...params,
    perpagecount: 2000,
  }
  this.columnDefs = columnDefsForNoFutureAlertsCompanies;
  
  try {
    let taxCompaniesData = await this.RMApi.getTaxCompanies(params);
    let bizCompaniesData = await this.RMApi.getBizCompanies(params);
    
    const userInfo = await this.RMApi.getUserInfo();
    if (!userInfo) {
      console.error("User info not loaded");
      return;
    }
    
    console.log("Tax Companies Data count:", taxCompaniesData?.data?.length || 0);
    console.log("Biz Companies Data count:", bizCompaniesData?.data?.length || 0);
    
    // Get current date (set to start of day for proper comparison)
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0); // Set to beginning of day
    console.log("Current date (start of day):", currentDate.toISOString());
    
    // Function to filter data based on user role AND date condition
    const filterDataByRoleAndDate = (data, sourceName) => {
      if (!data || !data.data) {
        console.log(`${sourceName}: No data available`);
        return { data: [], count: 0 };
      }
      
      console.log(`${sourceName}: Processing ${data.data.length} records`);
      let filteredItems = data.data;
      
      // Apply role-based filtering first
      if (userInfo.Role === "Receivable Manager Head" || userInfo.Role === "Receivable Manager") {
        if (userInfo.Role === "Receivable Manager") {
          const beforeRoleFilter = filteredItems.length;
          filteredItems = filteredItems.filter(item => {
            if (item.Receivable_Manager && item.Receivable_Manager.id) {
              return item.Receivable_Manager.id === userInfo.CRM_Record_ID;
            }
            return false;
          }) || [];
          console.log(`${sourceName}: After role filtering: ${filteredItems.length} of ${beforeRoleFilter}`);
        }
      }
      
      // Apply date filtering: only include items where Last_Follow_Up_On/Last_Follow_Up_Date is not a future date
      const beforeDateFilter = filteredItems.length;
      filteredItems = filteredItems.filter(item => {
        // Check for different possible field names
        const followUpDateStr = item.Last_Follow_Up_On || item.Last_Follow_Up_Date;
        
        // If no follow-up date, include it
        if (!followUpDateStr) {
          return true;
        }
        
        try {
          // Parse the date string
          let followUpDate = new Date(followUpDateStr);
          
          // Handle date-only strings (YYYY-MM-DD)
          if (followUpDateStr.includes('T') === false) {
            // For date-only strings, parse manually to avoid timezone issues
            const parts = followUpDateStr.split('-');
            if (parts.length === 3) {
              // Create date at start of day to avoid timezone issues
              followUpDate = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
            }
          }
          
          // Check if the date is valid
          if (isNaN(followUpDate.getTime())) {
            console.warn(`${sourceName}: Invalid date format:`, followUpDateStr);
            return true; // Include items with invalid dates
          }
          
          // Set to start of day for comparison
          followUpDate.setHours(0, 0, 0, 0);
          
          // Debug specific dates if needed
          if (followUpDateStr === "2026-01-28") {
            console.log("DEBUG - Found date 2026-01-28:", {
              followUpDate: followUpDate.toISOString(),
              currentDate: currentDate.toISOString(),
              isFuture: followUpDate > currentDate
            });
          }
          
          // Only include if followUpDate is less than or equal to currentDate
          const isNotFuture = followUpDate <= currentDate;
          
          if (!isNotFuture) {
            console.log(`${sourceName}: Excluding future date: ${followUpDateStr} (parsed as ${followUpDate.toISOString()})`);
          }
          
          return isNotFuture;
          
        } catch (error) {
          console.error(`${sourceName}: Error parsing date ${followUpDateStr}:`, error);
          return true; // Include items with parsing errors
        }
      });
      
      console.log(`${sourceName}: After date filtering: ${filteredItems.length} of ${beforeDateFilter}`);
      
      return {
        ...data,
        data: filteredItems,
        count: filteredItems.length
      };
    };
    
    // Filter both datasets
    const filteredTaxData = filterDataByRoleAndDate(taxCompaniesData, "Tax Companies");
    const filteredBizData = filterDataByRoleAndDate(bizCompaniesData, "Biz Companies");
    
    // Combine the filtered data
    const combinedData = {
      data: [...(filteredTaxData.data || []), ...(filteredBizData.data || [])],
      count: (filteredTaxData.count || 0) + (filteredBizData.count || 0)
    };
    
    console.log(`Final No-Future-Alerts data: ${combinedData.count} records total`);
    
    // Debug: Show dates in combined data
    if (combinedData.data.length > 0) {
      console.log("Dates in filtered data (first 10):");
      combinedData.data.slice(0, 10).forEach((item, index) => {
        const dateStr = item.Last_Follow_Up_On || item.Last_Follow_Up_Date || 'No date';
        console.log(`${index + 1}. ${dateStr}`);
      });
      
      // Check if any future dates slipped through
      const currentDateCheck = new Date();
      currentDateCheck.setHours(0, 0, 0, 0);
      
      const futureDates = combinedData.data.filter(item => {
        const dateStr = item.Last_Follow_Up_On || item.Last_Follow_Up_Date;
        if (!dateStr) return false;
        
        try {
          let date = new Date(dateStr);
          if (dateStr.includes('T') === false) {
            const parts = dateStr.split('-');
            if (parts.length === 3) {
              date = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
            }
          }
          date.setHours(0, 0, 0, 0);
          return date > currentDateCheck;
        } catch {
          return false;
        }
      });
      
      if (futureDates.length > 0) {
        console.warn(`WARNING: ${futureDates.length} future dates found in filtered data!`);
        futureDates.forEach(item => {
          console.warn(`Future date: ${item.Last_Follow_Up_On || item.Last_Follow_Up_Date}`);
        });
      }
    }
    
    // Store the server-side count
    window.totalrow = combinedData.count;
    
    // Convert data to grid data (JSON to Object)
    this.rowdata = this.mcmDao.converttoGrdiData(combinedData.data);
    
    window.gridApi?.setGridOption("rowData", this.rowdata);
    
    initialzeSystemDefaultGridFilterForTaxCompanis(this.getgridFiltercout.bind(this));
    window.gridApi?.setGridOption("columnDefs", this.columnDefs);
    
    window.gridApi?.hideOverlay();
    el.hide();
    
    this.intializepaginationstatussDetails();
    this.initializesavedFilters();
  }
  catch (error) {
    console.log("Error loading No-Future-Alerts data:", error);
  }
}
    else if (tabName === "TAX-COMPANIES" && !TopView) {
      params = {
        ...params,
        perpagecount: 2000,

      }
      this.columnDefs = columnDefsForTaxCompanies;
      try {
        let data = await this.RMApi.getTaxCompanies(params);
        const userInfo = await this.RMApi.getUserInfo();
        if (!userInfo) {
          console.error("User info not loaded");
          return;
        }
        console.log("BizSetup", data);
        console.log("User Info:", userInfo);
        // const filteredData = data?.data?.filter(item => {
        //   // Check if Receivable_Manager exists and has an id property
        //   if (item.Receivable_Manager && item.Receivable_Manager.id) {
        //     return item.Receivable_Manager.id === userInfo.CRM_Record_ID;
        //   }
        //   return false;
        // });
        let filteredData;
        // Check if user has "Receivable Manager Head" or "Receivable Manager" role
        if (userInfo.Role === "Receivable Manager Head" || userInfo.Role === "Receivable Manager") {
          // For Receivable Manager Head: return all data
          if (userInfo.Role === "Receivable Manager Head") {
            filteredData = {
              ...data,
              data: data?.data || [],
              count: data?.count || 0
            };
            console.log("Returning unfiltered data for Receivable Manager Head");
          }
          // For Receivable Manager: filter based on CRM_Record_ID
          else {
            const filteredItems = data?.data?.filter(item => {
              if (item.Receivable_Manager && item.Receivable_Manager.id) {
                return item.Receivable_Manager.id === userInfo.CRM_Record_ID;
              }
              return false;
            }) || [];

            filteredData = {
              ...data,
              data: filteredItems,
              count: filteredItems.length
            };
            console.log(`Filtered data for ${userInfo.Role}`);
          }
        } else {
          // Handle other roles - return all data or no data based on your requirement
          console.log("User role not recognized, returning all data");
          filteredData = data;
        }

        // Store the server-side count
        window.totalrow = filteredData.count;
        // Convert data to grid data (JSON to Object)
        this.rowdata = this.mcmDao.converttoGrdiData(filteredData.data);

        window.gridApi?.setGridOption("rowData", this.rowdata);

        initialzeSystemDefaultGridFilterForTaxCompanis(this.getgridFiltercout.bind(this));
        window.gridApi?.setGridOption("columnDefs", this.columnDefs);

        window.gridApi?.hideOverlay();
        el.hide();

        this.intializepaginationstatussDetails();
        this.initializesavedFilters();
      }
      catch (error) {
        console.log(error);
      }
    }

    else if (tabName == "BIZ-SETUP-EXPIRED-45" && !TopView) {
      params = {
        ...params,
        perpagecount: 2000,

      }
      this.columnDefs = columnDefsForBizExpired45;
      try {
        let data = await this.RMApi.getBizExpired45Companies(params);
        const userInfo = await this.RMApi.getUserInfo();
        if (!userInfo) {
          console.error("User info not loaded");
          return;
        }
        console.log("BizSetup", data);
        console.log("User Info:", userInfo);
        let filteredData;
        // Check if user has "Receivable Manager Head" or "Receivable Manager" role
        if (userInfo.Role === "Receivable Manager Head" || userInfo.Role === "Receivable Manager") {
          // For Receivable Manager Head: return all data
          if (userInfo.Role === "Receivable Manager Head") {
            filteredData = {
              ...data,
              data: data?.data || [],
              count: data?.count || 0
            };
            console.log("Returning unfiltered data for Receivable Manager Head");
          }
          // For Receivable Manager: filter based on CRM_Record_ID
          else {
            const filteredItems = data?.data?.filter(item => {
              if (item.Receivable_Manager && item.Receivable_Manager.id) {
                return item.Receivable_Manager.id === userInfo.CRM_Record_ID;
              }
              return false;
            }) || [];

            filteredData = {
              ...data,
              data: filteredItems,
              count: filteredItems.length
            };
            console.log(`Filtered data for ${userInfo.Role}`);
          }
        } else {
          // Handle other roles - return all data or no data based on your requirement
          console.log("User role not recognized, returning all data");
          filteredData = data;
        }

        // Store the server-side count
        window.totalrow = filteredData.count;
        // Convert data to grid data (JSON to Object)
        this.rowdata = this.mcmDao.converttoGrdiData(filteredData.data);


        window.gridApi?.setGridOption("rowData", this.rowdata);
        initialzeSystemDefaultGridFilterForBizSetupExpired45(this.getgridFiltercout.bind(this));
        window.gridApi?.setGridOption("columnDefs", this.columnDefs);

        window.gridApi?.hideOverlay();
        el.hide();

        this.intializepaginationstatussDetails();
        this.initializesavedFilters();


      }
      catch (error) {
        console.log(error);
      }
    }
    else if (tabName == "COMPANY-WITHOUT-EXPIRY" && !TopView) {
      params = {
        ...params,
        perpagecount: 2000,

      }
      this.columnDefs = columnDefsForCompanyWithoutExpiry;
      try {
        let data = await this.RMApi.getCompanyWithoutExpiry(params);
        const userInfo = await this.RMApi.getUserInfo();
        if (!userInfo) {
          console.error("User info not loaded");
          return;
        }
        console.log("BizSetup", data);
        console.log("User Info:", userInfo);
        let filteredData;
        // Check if user has "Receivable Manager Head" or "Receivable Manager" role
        if (userInfo.Role === "Receivable Manager Head" || userInfo.Role === "Receivable Manager") {
          // For Receivable Manager Head: return all data
          if (userInfo.Role === "Receivable Manager Head") {
            filteredData = {
              ...data,
              data: data?.data || [],
              count: data?.count || 0
            };
            console.log("Returning unfiltered data for Receivable Manager Head");
          }
          // For Receivable Manager: filter based on CRM_Record_ID
          else {
            const filteredItems = data?.data?.filter(item => {
              if (item.Receivable_Manager && item.Receivable_Manager.id) {
                return item.Receivable_Manager.id === userInfo.CRM_Record_ID;
              }
              return false;
            }) || [];

            filteredData = {
              ...data,
              data: filteredItems,
              count: filteredItems.length
            };
            console.log(`Filtered data for ${userInfo.Role}`);
          }
        } else {
          // Handle other roles - return all data or no data based on your requirement
          console.log("User role not recognized, returning all data");
          filteredData = data;
        }

        // Store the server-side count
        window.totalrow = filteredData.count;
        // Convert data to grid data (JSON to Object)
        this.rowdata = this.mcmDao.converttoGrdiData(filteredData.data);


        window.gridApi?.setGridOption("rowData", this.rowdata);
        initialzeSystemDefaultGridFilterForCompanyWithoutExpiry(this.getgridFiltercout.bind(this));
        window.gridApi?.setGridOption("columnDefs", this.columnDefs);

        window.gridApi?.hideOverlay();
        el.hide();

        this.intializepaginationstatussDetails();
        this.initializesavedFilters();


      }

      catch (error) {
        console.log(error);
      }
    }
    //MISSING-A/R-COMPANIE
    else if (tabName == "MISSING-A/R-COMPANIES" && !TopView) {
      this.columnDefs = columnDefsForCompanyWithoutAR;
      try {
        let data = await this.RMApi.getCompanyWithoutAR({
          ...params,
          perpagecount: 2000
        });
        const userInfo = await this.RMApi.getUserInfo();
        if (!userInfo) {
          console.error("User info not loaded");
          return;
        }
        console.log("BizSetup", data);
        console.log("User Info:", userInfo);
        let filteredData;
        // Check if user has "Receivable Manager Head" or "Receivable Manager" role
        if (userInfo.Role === "Receivable Manager Head" || userInfo.Role === "Receivable Manager") {
          // For Receivable Manager Head: return all data
          if (userInfo.Role === "Receivable Manager Head") {
            filteredData = {
              ...data,
              data: data?.data || [],
              count: data?.count || 0
            };
            console.log("Returning unfiltered data for Receivable Manager Head");
          }
          // For Receivable Manager: filter based on CRM_Record_ID
          else {
            const filteredItems = data?.data?.filter(item => {
              if (item.Receivable_Manager && item.Receivable_Manager.id) {
                return item.Receivable_Manager.id === userInfo.CRM_Record_ID;
              }
              return false;
            }) || [];

            filteredData = {
              ...data,
              data: filteredItems,
              count: filteredItems.length
            };
            console.log(`Filtered data for ${userInfo.Role}`);
          }
        } else {
          // Handle other roles - return all data or no data based on your requirement
          console.log("User role not recognized, returning all data");
          filteredData = data;
        }

        // Store the server-side count
        window.totalrow = filteredData.count;
        // Convert data to grid data (JSON to Object)
        this.rowdata = this.mcmDao.converttoGrdiData(filteredData.data);

        window.gridApi?.setGridOption("rowData", this.rowdata);
        initialzeSystemDefaultGridFilterForCompanyWithoutExpiry(this.getgridFiltercout.bind(this));
        window.gridApi?.setGridOption("columnDefs", this.columnDefs);

        window.gridApi?.hideOverlay();
        el.hide();

        this.intializepaginationstatussDetails();
        this.initializesavedFilters();


      }

      catch (error) {
        console.log(error);
      }
    }
    else if (tabName == "Today-Alerts" && !TopView) {
      this.columnDefs = columnDefsForFollowups;
      try {
        let data = await this.RMApi.getTodayFollowups({
          ...params,
          companyid: cmpid,
          fields: this.followupFields,
          username: username
        });
        // console.log(data);
        this.rowdata = this.mcmDao.converttoFollowupGrdiData(data.data);
        console.log(this.rowdata)
        window.totalrow = data.count;
        //this.rowdata = this.mcmDao.converttoGrdiData(data.data);


        window.gridApi?.setGridOption("rowData", this.rowdata);
        window.gridApi?.setGridOption("columnDefs", this.columnDefs);
        window.gridApi.setGridOption("rowHeight", 60);
        window.gridApi.setGridOption("groupDisplayType", "multipleColumns");


        // autoGroupColumnDef: {
        //   minWidth: 200,
        // },
        // rowGroupPanelShow: "always",
        // groupDefaultExpanded: 1,
        //  window.gridApi?.setGridOption("autoGroupColumnDef",{ minWidth: 200,})
        // window.gridApi?.setGridOption("rowGroupPanelShow","always")
        // window.gridApi?.setGridOption("groupDefaultExpanded",1)


        //window.gridApi.hideFilter()
        window.gridApi?.hideOverlay();
        const filterRow = document.querySelector('#filterrow');
        console.log(filterRow)
        if (filterRow) {
          filterRow.classList.add('d-none');
        }

        filterRow.hide();

        this.intializepaginationstatussDetails();

      }
      catch (e) {
        console.log(e)
      }

    }
    else if (tabName == "All-Alerts" && !TopView) {
      this.columnDefs = columnDefsForFollowupsGrouped;
      try {
        let data = await this.RMApi.getAllFollowups({
          ...params,
          companyid: cmpid,
          fields: this.followupFields,
          username: username
        });
        console.log("All-Alerts", data);
        this.rowdata = this.mcmDao.converttoFollowupGrdiData(data.data);
        console.log(this.rowdata)
        window.totalrow = data.count;
        //this.rowdata = this.mcmDao.converttoGrdiData(data.data);


        window.gridApi?.setGridOption("rowData", this.rowdata);
        window.gridApi?.setGridOption("columnDefs", this.columnDefs);
        window.gridApi.setGridOption("rowHeight", 60);
        window.gridApi.setGridOption("groupDisplayType", "multipleColumns");


        // autoGroupColumnDef: {
        //   minWidth: 200,
        // },
        // rowGroupPanelShow: "always",
        // groupDefaultExpanded: 1,
        //  window.gridApi?.setGridOption("autoGroupColumnDef",{ minWidth: 200,})
        // window.gridApi?.setGridOption("rowGroupPanelShow","always")
        // window.gridApi?.setGridOption("groupDefaultExpanded",1)


        //window.gridApi.hideFilter()
        window.gridApi?.hideOverlay();
        const filterRow = document.querySelector('#filterrow');
        console.log(filterRow)
        if (filterRow) {
          filterRow.classList.add('d-none');
        }

        filterRow.hide();

        this.intializepaginationstatussDetails();

      }
      catch (e) {
        console.log(e)
      }

    }


    else if (TopView == "Follow-Up") {
      this.columnDefs = columnDefsForFollowups;
      try {
        let data = await this.RMApi.getOtherFollowup({
          ...params,
          companyid: cmpid,
          fields: this.followupFields,

        });
        this.rowdata = this.mcmDao.converttoFollowupGrdiData(data.data);
        console.log(this.rowdata)
        window.totalrow = data.count;
        //this.rowdata = this.mcmDao.converttoGrdiData(data.data);


        window.gridApi?.setGridOption("rowData", this.rowdata);
        window.gridApi?.setGridOption("columnDefs", this.columnDefs);
        window.gridApi.setGridOption("rowHeight", 60);
        window.gridApi.setGridOption("groupDisplayType", "multipleColumns");


        // autoGroupColumnDef: {
        //   minWidth: 200,
        // },
        // rowGroupPanelShow: "always",
        // groupDefaultExpanded: 1,
        //  window.gridApi?.setGridOption("autoGroupColumnDef",{ minWidth: 200,})
        // window.gridApi?.setGridOption("rowGroupPanelShow","always")
        // window.gridApi?.setGridOption("groupDefaultExpanded",1)


        //window.gridApi.hideFilter()
        window.gridApi?.hideOverlay();
        const filterRow = document.querySelector('#filterrow');
        console.log(filterRow)
        if (filterRow) {
          filterRow.classList.add('d-none');
        }

        filterRow.hide();

        this.intializepaginationstatussDetails();

      }
      catch (e) {
        console.log(e)
      }

    }
  }

  upatetoppaginationstatussDetails() {
    // Use the server-side count instead of calculating from rowdata
    //  1 to 50 of 44 entries
    window.dom_pagination_status_details.innerText = `Showing ${window.currentpage * window.perPagecount || 1
      } to ${Math.min(
        (window.currentpage + 1) * window.perPagecount,
        window.totalrow
      )} of ${window.totalrow} entries`;
  }

  intializepaginationstatussDetails() {
    // Remove redundant totalrow assignment since it's set in intializeAggrid
    window.dom_pagination_status_details.innerText = `Showing ${window.currentpage * window.perPagecount || 1
      } to ${Math.min(
        (window.currentpage + 1) * window.perPagecount,
        window.totalrow
      )} of ${window.totalrow} entries`;
  }

  initialzeGridtopPagination() {
    window.paginationPageSizeSelector.forEach((element) => {
      const paginationPageSizeSelector = document.createElement("option");
      paginationPageSizeSelector.value = element;
      paginationPageSizeSelector.innerText = element;

      if (element === window.perPagecount) {
        paginationPageSizeSelector.selected = true;
      }
      window.dom_paginationPageSize.appendChild(paginationPageSizeSelector);
    });
  }
  getgridFiltercout(value) {
    try {
      return this.customFilterAggridCount.getCount(this.rowdata, value);
    } catch (error) {
      return 0;
    }
  }
  initializesavedFilters() {
    this.RMApi.getaggridfilterlist().then((data) => {
      var index = 0;
      data.data.forEach((element) => {
        let value = JSON.parse(element.jsons);
        let key = element.filtername;
        var id = element.mids;
        index++;
        const filterdiv = document.createElement("div");
        filterdiv.classList.add("filterdiv");
        const filterButton = document.createElement("button");
        filterButton.setAttribute("data-filter-id", id);
        filterButton.classList.add(
          "btn",
          "btn-primary",
          "p-2",

          "btn_filter"
        );
        filterButton.innerText = key;

        const badge = document.createElement("span");
        badge.classList.add("badge", "badge-warning");
        badge.innerText = this.getgridFiltercout(value);

        const badge_delete = document.createElement("span");
        badge_delete.classList.add("badge", "btn", "badge-delete");
        badge_delete.innerHTML = '<i class="fas fa-trash"></i>';
        badge_delete.title = "Delete";

        badge_delete.addEventListener("click", async () => {
          if (confirm("Are you sure you want to delete this filter?")) {
            await this.RMApi.deleteaggridfilter(id);
            filterdiv.remove();
          }
        });

        filterButton.id = "filterButtonsaved" + index;
        filterButton.addEventListener("click", () => {
          window.gridApi.setFilterModel(value);
        });
        filterdiv.appendChild(badge);
        filterdiv.appendChild(badge_delete);
        filterdiv.appendChild(filterButton);
        window.dom_btn_filter_group.appendChild(filterdiv);
      });
    });
  }


}

