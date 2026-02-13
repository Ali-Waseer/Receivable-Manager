class RMAggrid {
  constructor() {
    this.rowdata = [];
    this.RMApi = new RMApi();

    this.customFilterAggridCount = new customFilterAggridCount();
    this.followupFields= "id,Follow_Up,Owner.first_name,Owner.last_name,Company_Id, Company, Due_Date, Follow_Up_Type,Status,Modified_Time,Owner.profile.name,Owner.email,Comments,Owner,Created_By_Role,Created_By.first_name,Created_By.last_name,Created_By,Created_Time,Modified_By.first_name,Modified_By.last_name,Modified_By";

    this.mcmDao = new rmDao();
  }

  /**
   * Helper: filters data based on user role
   * - Receivable Manager Head: sees all data
   * - Receivable Manager: sees only their assigned companies
   * - Other roles: sees all data
   */
  filterByRole(data, userInfo) {
    if (!userInfo) return data;

    if (userInfo.Role === "Receivable Manager Head") {
      return {
        ...data,
        data: data?.data || [],
        count: data?.count || 0
      };
    }

    if (userInfo.Role === "Receivable Manager") {
      const filteredItems = (data?.data || []).filter(item => {
        return item.Receivable_Manager?.id === userInfo.CRM_Record_ID;
      });
      return {
        ...data,
        data: filteredItems,
        count: filteredItems.length
      };
    }

    // Other roles - return all data
    return data;
  }

  async intializeAggrid(tabName,TopView,cmpid) {
    console.log(tabName,cmpid);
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

    if(tabName === "BIZ-SETUP-COMPANIES" && !TopView) {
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

        const filteredData = this.filterByRole(data, userInfo);

        window.totalrow = filteredData.count;
        this.rowdata = this.mcmDao.converttoGrdiData(filteredData.data);

        window.gridApi?.setGridOption("rowData", this.rowdata);

        initialzeSystemDefaultGridFilterForBizCompanis(this.getgridFiltercout.bind(this));
        window.gridApi?.setGridOption("columnDefs", this.columnDefs);

        window.gridApi?.hideOverlay();
        el.hide();

        this.intializepaginationstatussDetails();
        this.initializesavedFilters();
      }
      catch(error) {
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
        currentDate.setHours(0, 0, 0, 0);

        const filterDataByRoleAndDate = (data, sourceName) => {
          if (!data || !data.data) {
            console.log(`${sourceName}: No data available`);
            return { data: [], count: 0 };
          }

          console.log(`${sourceName}: Processing ${data.data.length} records`);
          let filteredItems = data.data;

          // Apply role-based filtering first
          if (userInfo.Role === "Receivable Manager") {
            const beforeRoleFilter = filteredItems.length;
            filteredItems = filteredItems.filter(item => {
              return item.Receivable_Manager?.id === userInfo.CRM_Record_ID;
            }) || [];
            console.log(`${sourceName}: After role filtering: ${filteredItems.length} of ${beforeRoleFilter}`);
          }

          // Apply date filtering: only include items where Last_Follow_Up_On is not a future date
          const beforeDateFilter = filteredItems.length;
          filteredItems = filteredItems.filter(item => {
            const followUpDateStr = item.Last_Follow_Up_On || item.Last_Follow_Up_Date;

            // If no follow-up date, include it
            if (!followUpDateStr) {
              return true;
            }

            try {
              let followUpDate;
              // Handle date-only strings (YYYY-MM-DD) to avoid timezone issues
              if (!followUpDateStr.includes('T')) {
                const parts = followUpDateStr.split('-');
                if (parts.length === 3) {
                  followUpDate = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
                } else {
                  followUpDate = new Date(followUpDateStr);
                }
              } else {
                followUpDate = new Date(followUpDateStr);
              }

              if (isNaN(followUpDate.getTime())) {
                console.warn(`${sourceName}: Invalid date format:`, followUpDateStr);
                return true;
              }

              followUpDate.setHours(0, 0, 0, 0);

              // Only include if followUpDate is not in the future
              const isNotFuture = followUpDate <= currentDate;

              if (!isNotFuture) {
                console.log(`${sourceName}: Excluding future date: ${followUpDateStr}`);
              }

              return isNotFuture;

            } catch (error) {
              console.error(`${sourceName}: Error parsing date ${followUpDateStr}:`, error);
              return true;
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

        window.totalrow = combinedData.count;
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
    else if(tabName === "TAX-COMPANIES" && !TopView) {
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
        console.log("TaxCompanies", data);
        console.log("User Info:", userInfo);

        const filteredData = this.filterByRole(data, userInfo);

        window.totalrow = filteredData.count;
        this.rowdata = this.mcmDao.converttoGrdiData(filteredData.data);

        window.gridApi?.setGridOption("rowData", this.rowdata);

        initialzeSystemDefaultGridFilterForTaxCompanis(this.getgridFiltercout.bind(this));
        window.gridApi?.setGridOption("columnDefs", this.columnDefs);

        window.gridApi?.hideOverlay();
        el.hide();

        this.intializepaginationstatussDetails();
        this.initializesavedFilters();
      }
      catch(error) {
        console.log(error);
      }
    }

  else if(tabName == "BIZ-SETUP-EXPIRED-45" && !TopView) {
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

      const filteredData = this.filterByRole(data, userInfo);

      window.totalrow = filteredData.count;
      this.rowdata = this.mcmDao.converttoGrdiData(filteredData.data);

      window.gridApi?.setGridOption("rowData", this.rowdata);
      initialzeSystemDefaultGridFilterForBizSetupExpired45(this.getgridFiltercout.bind(this));
      window.gridApi?.setGridOption("columnDefs", this.columnDefs);

      window.gridApi?.hideOverlay();
      el.hide();

      this.intializepaginationstatussDetails();
      this.initializesavedFilters();
    }
    catch(error) {
      console.log(error);
    }
  }
  else if(tabName == "COMPANY-WITHOUT-EXPIRY" && !TopView) {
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

      const filteredData = this.filterByRole(data, userInfo);

      window.totalrow = filteredData.count;
      this.rowdata = this.mcmDao.converttoGrdiData(filteredData.data);

      window.gridApi?.setGridOption("rowData", this.rowdata);
      initialzeSystemDefaultGridFilterForCompanyWithoutExpiry(this.getgridFiltercout.bind(this));
      window.gridApi?.setGridOption("columnDefs", this.columnDefs);

      window.gridApi?.hideOverlay();
      el.hide();

      this.intializepaginationstatussDetails();
      this.initializesavedFilters();
    }
    catch(error) {
      console.log(error);
    }
  }
  //MISSING-A/R-COMPANIE
    else if(tabName == "MISSING-A/R-COMPANIES" && !TopView) {
    this.columnDefs = columnDefsForCompanyWithoutAR;
    try {
      let data = await this.RMApi.getCompanyWithoutAR({
        ...params,
        perpagecount:2000
      });
      const userInfo = await this.RMApi.getUserInfo();
      if (!userInfo) {
        console.error("User info not loaded");
        return;
      }

      const filteredData = this.filterByRole(data, userInfo);

      window.totalrow = filteredData.count;
      this.rowdata = this.mcmDao.converttoGrdiData(filteredData.data);

      window.gridApi?.setGridOption("rowData", this.rowdata);
      initialzeSystemDefaultGridFilterForCompanyWithoutExpiry(this.getgridFiltercout.bind(this));
      window.gridApi?.setGridOption("columnDefs", this.columnDefs);

      window.gridApi?.hideOverlay();
      el.hide();

      this.intializepaginationstatussDetails();
      this.initializesavedFilters();
    }
    catch(error) {
      console.log(error);
    }
  }
    else if (tabName == "Today-Alerts" && !TopView){
       this.columnDefs = columnDefsForFollowups;
    try{
    let data = await this.RMApi.getTodayFollowups({
      ...params,
      companyid:cmpid,
      fields:this.followupFields,
      username:username
    });
    this.rowdata = this.mcmDao.converttoFollowupGrdiData(data.data);
    console.log(this.rowdata)
    window.totalrow = data.count;

      window.gridApi?.setGridOption("rowData", this.rowdata);
      window.gridApi?.setGridOption("columnDefs", this.columnDefs);
      window.gridApi.setGridOption("rowHeight",60);
     window.gridApi.setGridOption("groupDisplayType", "multipleColumns");

      window.gridApi?.hideOverlay();
const filterRow = document.querySelector('#filterrow');
console.log(filterRow)
if (filterRow) {
  filterRow.classList.add('d-none');
}

      filterRow.hide();

      this.intializepaginationstatussDetails();

    }
    catch (e){
        console.log(e)
    }

    }
        else if (tabName == "All-Alerts" && !TopView){
       this.columnDefs = columnDefsForFollowupsGrouped;
    try{
    let data = await this.RMApi.getAllFollowups({
      ...params,
      companyid:cmpid,
      fields:this.followupFields,
      username:username
    });
    this.rowdata = this.mcmDao.converttoFollowupGrdiData(data.data);
    console.log(this.rowdata)
    window.totalrow = data.count;

      window.gridApi?.setGridOption("rowData", this.rowdata);
      window.gridApi?.setGridOption("columnDefs", this.columnDefs);
      window.gridApi.setGridOption("rowHeight",60);
     window.gridApi.setGridOption("groupDisplayType", "multipleColumns");

      window.gridApi?.hideOverlay();
const filterRow = document.querySelector('#filterrow');
console.log(filterRow)
if (filterRow) {
  filterRow.classList.add('d-none');
}

      filterRow.hide();

      this.intializepaginationstatussDetails();

    }
    catch (e){
        console.log(e)
    }

    }


  else if (TopView == "Follow-Up"){
    this.columnDefs = columnDefsForFollowups;
    try{
    let data = await this.RMApi.getOtherFollowup({
      ...params,
      companyid:cmpid,
      fields:this.followupFields,

    });
    this.rowdata = this.mcmDao.converttoFollowupGrdiData(data.data);
    console.log(this.rowdata)
window.totalrow = data.count;

      window.gridApi?.setGridOption("rowData", this.rowdata);
      window.gridApi?.setGridOption("columnDefs", this.columnDefs);
      window.gridApi.setGridOption("rowHeight",60);
      window.gridApi.setGridOption("groupDisplayType", "multipleColumns");

      window.gridApi?.hideOverlay();
const filterRow = document.querySelector('#filterrow');
console.log(filterRow)
if (filterRow) {
  filterRow.classList.add('d-none');
}

      filterRow.hide();

      this.intializepaginationstatussDetails();

    }
    catch (e){
        console.log(e)
    }

    }
}

  upatetoppaginationstatussDetails() {
    // Use the server-side count instead of calculating from rowdata
    //  1 to 50 of 44 entries
    window.dom_pagination_status_details.innerText = `Showing ${
      window.currentpage * window.perPagecount || 1
    } to ${Math.min(
      (window.currentpage + 1) * window.perPagecount,
      window.totalrow
    )} of ${window.totalrow} entries`;
  }

  intializepaginationstatussDetails() {
    // Remove redundant totalrow assignment since it's set in intializeAggrid
    window.dom_pagination_status_details.innerText = `Showing ${
      window.currentpage * window.perPagecount || 1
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
