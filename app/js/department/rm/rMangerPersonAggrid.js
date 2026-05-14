class RMAggrid {
  constructor() {
    this.rowdata = [];
    this.RMApi = new RMApi();
 this.currentTab = null; // Add this to store current tab
    this.customFilterAggridCount = new customFilterAggridCount();
    this.followupFields = "id,Follow_Up,Owner.first_name,Owner.last_name,Company_Id, Company, Due_Date, Follow_Up_Type,Status,Modified_Time,Owner.profile.name,Owner.email,Comments,Owner,Created_By_Role,Created_By.first_name,Created_By.last_name,Created_By,Created_Time,Modified_By.first_name,Modified_By.last_name,Modified_By";

    this.mcmDao = new rmDao();
  }
 fixGridHeight() {
    if (window.gridApi) {
      setTimeout(() => {
        window.gridApi.refreshHeader();
        window.gridApi.sizeColumnsToFit();
        
        const gridElement = document.querySelector('#myGrid');
        if (gridElement) {
          gridElement.style.height = '100%';
        }
      }, 300);
    }
  }
  /**
   * Helper: filters data based on user role
   * - Receivable Manager Head: sees all data
   * - Receivable Manager: sees only their assigned companies
   * - Other roles: sees all data
   */

  calculateProjectionTotals(data, dateRanges, parseDateFn) {
    // Initialize totals structure
    const totals = {
      all: { projectedAmount: 0, paidAmount: 0, pendingAmount: 0, count: 0 },
      lastTwoMonths: { projectedAmount: 0, paidAmount: 0, pendingAmount: 0, count: 0 },
      currentMonth: { projectedAmount: 0, paidAmount: 0, pendingAmount: 0, count: 0 },
      nextMonth: { projectedAmount: 0, paidAmount: 0, pendingAmount: 0, count: 0 }
    };

    data.forEach(item => {
      const serviceAmount = parseFloat(item.Service_Amount) || 0;
      const paidAmount = parseFloat(item.Paid_Amount) || 0;
      const discountAmount = parseFloat(item.Discount_Amount) || 0;

      // Total Paid = Paid Amount + Discount Amount only (paidDiscountAmount removed)
      const totalPaid = paidAmount + discountAmount;

      // Pending = Service Amount - Total Paid
      const pendingAmount = serviceAmount - totalPaid;

      // Update overall totals
      totals.all.projectedAmount += serviceAmount;
      totals.all.paidAmount += totalPaid;
      totals.all.pendingAmount += pendingAmount;
      totals.all.count++;

      // Categorize by date range
      if (item.Projection_Date) {
        const projDate = parseDateFn(item.Projection_Date);

        if (projDate) {
          // Last 2 months
          if (projDate >= dateRanges.last2MonthsStart && projDate <= dateRanges.last2MonthsEnd) {
            totals.lastTwoMonths.projectedAmount += serviceAmount;
            totals.lastTwoMonths.paidAmount += totalPaid;
            totals.lastTwoMonths.pendingAmount += pendingAmount;
            totals.lastTwoMonths.count++;
          }
          // Current month
          else if (projDate >= dateRanges.currentMonthStart && projDate <= dateRanges.currentMonthEnd) {
            totals.currentMonth.projectedAmount += serviceAmount;
            totals.currentMonth.paidAmount += totalPaid;
            totals.currentMonth.pendingAmount += pendingAmount;
            totals.currentMonth.count++;
          }
          // Next month
          else if (projDate >= dateRanges.nextMonthStart && projDate <= dateRanges.nextMonthEnd) {
            totals.nextMonth.projectedAmount += serviceAmount;
            totals.nextMonth.paidAmount += totalPaid;
            totals.nextMonth.pendingAmount += pendingAmount;
            totals.nextMonth.count++;
          }
        }
      }
    });

    // Format to 2 decimal places
    ['all', 'lastTwoMonths', 'currentMonth', 'nextMonth'].forEach(key => {
      totals[key].projectedAmount = totals[key].projectedAmount.toFixed(2);
      totals[key].paidAmount = totals[key].paidAmount.toFixed(2);
      totals[key].pendingAmount = totals[key].pendingAmount.toFixed(2);
    });

    console.log("Calculated totals (paidDiscountAmount removed):", totals);

    return totals;
  }
formatCurrency(amount) {
  return new Intl.NumberFormat('en-AE', {
    style: 'currency',
    currency: 'AED',
    minimumFractionDigits: 2
  }).format(amount || 0);
};
  updateProjectionTotals(totals) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-AE', {
      style: 'currency',
      currency: 'AED',
      minimumFractionDigits: 2
    }).format(amount || 0);
  };

  // Overall totals
  document.getElementById('total-projected').textContent = formatCurrency(totals.all.projectedAmount);
  document.getElementById('total-paid').textContent = formatCurrency(totals.all.paidAmount);
  document.getElementById('total-pending').textContent = formatCurrency(totals.all.pendingAmount);
  document.getElementById('total-count').textContent = totals.all.count;

  // Last 2 Months
  document.getElementById('last2-projected').textContent = formatCurrency(totals.lastTwoMonths.projectedAmount);
  document.getElementById('last2-paid').textContent = formatCurrency(totals.lastTwoMonths.paidAmount);
  document.getElementById('last2-pending').textContent = formatCurrency(totals.lastTwoMonths.pendingAmount);
  document.getElementById('last2-count').textContent = totals.lastTwoMonths.count;

  // Current Month
  document.getElementById('current-projected').textContent = formatCurrency(totals.currentMonth.projectedAmount);
  document.getElementById('current-paid').textContent = formatCurrency(totals.currentMonth.paidAmount);
  document.getElementById('current-pending').textContent = formatCurrency(totals.currentMonth.pendingAmount);
  document.getElementById('current-count').textContent = totals.currentMonth.count;

  // Next Month
  document.getElementById('next-projected').textContent = formatCurrency(totals.nextMonth.projectedAmount);
  document.getElementById('next-paid').textContent = formatCurrency(totals.nextMonth.paidAmount);
  document.getElementById('next-pending').textContent = formatCurrency(totals.nextMonth.pendingAmount);
  document.getElementById('next-count').textContent = totals.nextMonth.count;
}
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
  parseProjectionDate(dateStr) {
    if (!dateStr) return null;

    const months = {
      "Jan": 0, "Feb": 1, "Mar": 2, "Apr": 3, "May": 4, "Jun": 5,
      "Jul": 6, "Aug": 7, "Sep": 8, "Oct": 9, "Nov": 10, "Dec": 11
    };

    const parts = dateStr.split('-');
    if (parts.length !== 3) return null;

    const day = parseInt(parts[0]);
    const month = months[parts[1]];
    const year = parseInt(parts[2]);

    if (isNaN(day) || month === undefined || isNaN(year)) return null;

    return new Date(year, month, day);
  };

  filterByRoleForProjection(data, userInfo) {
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

        // console.log("itemCRM_Record_ID", item.CRM_Record_ID)
        return item.Receivable_Manager === userInfo.Full_Name;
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
// Add these methods to your RMAggrid class

filterByReceivableManager(data, receivableManagerName) {
  if (!receivableManagerName || receivableManagerName === "All") {
    return data;
  }
  
  const filteredItems = (data || []).filter(item => {
    let itemManager = null;
    
    if (item.Receivable_Manager) {
      if (typeof item.Receivable_Manager === 'object') {
        itemManager = item.Receivable_Manager.display_value || item.Receivable_Manager.name;
      } else {
        itemManager = item.Receivable_Manager;
      }
    } else if (item.RM_Name) {
      itemManager = item.RM_Name;
    }
    
    return itemManager === receivableManagerName;
  });
  
  return filteredItems;
}

getUniqueReceivableManagers(data) {
  const managers = new Set();
  
  data.forEach(item => {
    let manager = null;
    
    if (item.Receivable_Manager) {
      if (typeof item.Receivable_Manager === 'object') {
        manager = item.Receivable_Manager.display_value || item.Receivable_Manager.name;
      } else {
        manager = item.Receivable_Manager;
      }
    } else if (item.RM_Name) {
      manager = item.RM_Name;
    }
    
    if (manager && manager !== "N/A" && manager !== "null null") {
      managers.add(manager);
    }
  });
  
  return Array.from(managers).sort();
}

async handleManagerFilterChange(event) {
  console.log("Dropdown change event fired!", event);
  console.log("Selected value:", event.target.value);
  
  const selectedManager = event.target.value;
  
  // Use the stored tab name
  const activeTab = this.currentTab;
  console.log("Using stored tab:", activeTab);
  
  // Check if it's one of our projection tabs
  if (activeTab === "Current-Month-Target" || activeTab === "Current-Month-Achievement") {
    console.log(`Calling refreshDataWithManagerFilter for tab: ${activeTab}`);
    await this.refreshDataWithManagerFilter(activeTab, selectedManager);
  } else {
    console.log("Not a valid tab for filtering. Active tab:", activeTab);
  }
}

// for all role
// async initializeReceivableManagerDropdown(data) {
//   console.log("Initializing dropdown with data length:", data?.length);
  
//   const dropdown = document.getElementById('receivableManagerFilter');
//   console.log("Dropdown element found:", dropdown);
  
//   if (!dropdown) {
//     console.error("Dropdown element not found in the page!");
//     return;
//   }
  
//   // Clear existing options
//   dropdown.innerHTML = '<option value="All">All Receivable Managers</option>';
  
//   // Get unique managers
//   const managers = this.getUniqueReceivableManagers(data);
//   console.log("Unique managers found:", managers);
  
//   // Add managers to dropdown
//   managers.forEach(manager => {
//     const option = document.createElement('option');
//     option.value = manager;
//     option.textContent = manager;
//     dropdown.appendChild(option);
//   });
  
//   console.log("Dropdown now has", dropdown.options.length, "options");
  
//   // Remove existing listener and add new one
//   dropdown.removeEventListener('change', this.handleManagerFilterChange);
  
//   // Bind the handler to maintain 'this' context
//   this.handleManagerFilterChange = this.handleManagerFilterChange.bind(this);
//   dropdown.addEventListener('change', this.handleManagerFilterChange);
  
//   console.log("Event listener attached to dropdown");
// }


// Add this method for Target tab filtering

async initializeReceivableManagerDropdown(data) {
  // First check if user is Receivable Manager Head
  const userInfo = await this.RMApi.getUserInfo();
  if (!userInfo) {
    console.error("User info not loaded");
    return;
  }
  
  console.log("User role:", userInfo.Role);
  
  // Get the dropdown container and dropdown elements
  const dropdownContainer = document.getElementById('rmDropdownContainer');
  const dropdown = document.getElementById('receivableManagerFilter');
  
  if (!dropdown || !dropdownContainer) {
    console.error("Dropdown elements not found in the page!");
    return;
  }
  
  // Only show dropdown for Receivable Manager Head
  if (userInfo.Role === "Receivable Manager Head") {
    console.log("User is Receivable Manager Head - showing dropdown");
    dropdownContainer.style.display = 'block'; // Show the container
    
    // Clear existing options
    dropdown.innerHTML = '<option value="All">All Receivable Managers</option>';
    
    // Get unique managers
    const managers = this.getUniqueReceivableManagers(data);
    console.log("Unique managers found:", managers);
    
    // Add managers to dropdown
    managers.forEach(manager => {
      const option = document.createElement('option');
      option.value = manager;
      option.textContent = manager;
      dropdown.appendChild(option);
    });
    
    console.log("Dropdown now has", dropdown.options.length, "options");
    
    // Remove existing listener and add new one
    dropdown.removeEventListener('change', this.handleManagerFilterChange);
    
    // Bind the handler to maintain 'this' context
    this.handleManagerFilterChange = this.handleManagerFilterChange.bind(this);
    dropdown.addEventListener('change', this.handleManagerFilterChange);
    
    console.log("Event listener attached to dropdown");
  } else {
    // Hide the dropdown for other roles
    console.log("User is not Receivable Manager Head - hiding dropdown");
    dropdownContainer.style.display = 'none';
  }
}

filterTargetTabData(data) {
  console.log("Filtering Target tab data, input count:", data?.length);
  
  const dateRanges = this.getDateRanges();
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth();
  
  return data.filter(item => {
    if (!item.Projection_Date) return false;
    const projDate = this.parseProjectionDate(item.Projection_Date);
    if (!projDate) return false;
    
    const serviceAmount = parseFloat(item.Service_Amount) || 0;
    const paidAmount = parseFloat(item.Paid_Amount) || 0;
    const paidDiscount = parseFloat(item.Paid_Discount_Amount) || 0;
    const totalPaid = paidAmount + paidDiscount;
    const isFullyPaid = (item.Projection_Status === "Fully Paid") ||
      (serviceAmount > 0 && Math.abs(serviceAmount - totalPaid) < 0.01);
    
    // Last 2 months: only unpaid
    if (projDate >= dateRanges.last2MonthsStart && projDate <= dateRanges.last2MonthsEnd) {
      if (serviceAmount === 0) return false;
      if (isFullyPaid) return false;
      return true;
    }
    
    // Current or next month: include all
    if ((projDate >= dateRanges.currentMonthStart && projDate <= dateRanges.currentMonthEnd) ||
        (projDate >= dateRanges.nextMonthStart && projDate <= dateRanges.nextMonthEnd)) {
      return true;
    }
    
    return false;
  });
}

// Add this method for Achievement tab filtering
filterAchievementTabData(data) {
  console.log("Filtering Achievement tab data, input count:", data?.length);
  
  const dateRanges = this.getDateRanges();
  
  return data.filter(item => {
    if (!item.Projection_Date) return false;
    const projDate = this.parseProjectionDate(item.Projection_Date);
    if (!projDate) return false;
    
    // Current month only
    if (projDate >= dateRanges.currentMonthStart && projDate <= dateRanges.currentMonthEnd) {
      const paidAmount = parseFloat(item.Paid_Amount) || 0;
      const paidDiscount = parseFloat(item.Paid_Discount_Amount) || 0;
      const totalPaid = paidAmount + paidDiscount;
      
      return totalPaid > 0; // Has payment
    }
    
    return false;
  });
}

// Add this method to get date ranges
getDateRanges() {
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();
  
  const getMonthOffsetDate = (offset) => new Date(currentYear, currentMonth + offset, 1);
  
  return {
    last2MonthsStart: getMonthOffsetDate(-2),
    last2MonthsEnd: new Date(currentYear, currentMonth, 0),
    currentMonthStart: getMonthOffsetDate(0),
    currentMonthEnd: new Date(currentYear, currentMonth + 1, 0),
    nextMonthStart: getMonthOffsetDate(1),
    nextMonthEnd: new Date(currentYear, currentMonth + 2, 0)
  };
}
async refreshDataWithManagerFilter(tabName, selectedManager) {
  console.log(`Refreshing data for tab: ${tabName}, manager: ${selectedManager}`);
  
  try {
    window.gridApi?.showLoadingOverlay();
    
    const data = await this.RMApi.getTargetedProjectionsData();
    console.log("Data fetched, length:", data?.length);
    
    const userInfo = await this.RMApi.getUserInfo();
    if (!userInfo) {
      console.error("User info not loaded");
      return;
    }
    
    const formattedData = { 
      data: data || [], 
      count: data?.length || 0 
    };
    
    const roleFilteredData = this.filterByRoleForProjection(formattedData, userInfo);
    console.log("After role filtering:", roleFilteredData.data?.length);
    
    let managerFilteredData = roleFilteredData.data;
    if (selectedManager && selectedManager !== "All") {
      managerFilteredData = this.filterByReceivableManager(roleFilteredData.data, selectedManager);
      console.log(`After manager filter: ${managerFilteredData.length} records`);
    }
    
    // Use the passed tabName directly
    let finalFilteredData;
    
    if (tabName === "Current-Month-Target") {
      finalFilteredData = this.filterTargetTabData(managerFilteredData);
    } else if (tabName === "Current-Month-Achievement") {
      finalFilteredData = this.filterAchievementTabData(managerFilteredData);
    } else {
      // Default to Target tab if unknown
      console.log("Unknown tab, defaulting to Target filter");
      finalFilteredData = this.filterTargetTabData(managerFilteredData);
    }
    
    console.log(`Final filtered data: ${finalFilteredData.length} records`);
    
    window.totalrow = finalFilteredData.length;
    
    const dateRanges = this.getDateRanges();
    const totals = this.calculateProjectionTotals(
      finalFilteredData, 
      dateRanges, 
      this.parseProjectionDate
    );
    
    this.updateProjectionTotals(totals);
    this.updateSelectedManagerSummary(selectedManager, finalFilteredData);
    
    this.rowdata = this.mcmDao.convertToProjectionData(finalFilteredData);
    window.gridApi?.setGridOption("rowData", this.rowdata);
    window.gridApi?.hideOverlay();
    
    this.intializepaginationstatussDetails();
    
  } catch (error) {
    console.error("Error refreshing data:", error);
  }
}

updateSelectedManagerSummary(selectedManager, data) {

   const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-AE', {
      style: 'currency',
      currency: 'AED',
      minimumFractionDigits: 2
    }).format(amount || 0);
  };

  const summaryDiv = document.getElementById('selectedManagerSummary');
  const managerNameSpan = document.getElementById('selectedManagerName');
  const managerProjectedSpan = document.getElementById('managerProjected');
  const managerPaidSpan = document.getElementById('managerPaid');
  const managerPendingSpan = document.getElementById('managerPending');
  const managerCountSpan = document.getElementById('managerCount');
  
  if (!summaryDiv || !managerNameSpan) return;
  
  if (selectedManager && selectedManager !== "All") {
    let projected = 0, paid = 0, pending = 0;
    
    data.forEach(item => {
      const serviceAmount = parseFloat(item.Service_Amount) || 0;
      const paidAmount = parseFloat(item.Paid_Amount) || 0;
      const discountAmount = parseFloat(item.Discount_Amount) || 0;
      const totalPaid = paidAmount + discountAmount;
      
      projected += serviceAmount;
      paid += totalPaid;
      pending += (serviceAmount - totalPaid);
    });
    
    managerNameSpan.textContent = selectedManager;
    managerProjectedSpan.textContent = `${formatCurrency(projected)}`;
    managerPaidSpan.textContent = `${formatCurrency(paid)}`;
    managerPendingSpan.textContent = `${formatCurrency(pending)}`;
    managerCountSpan.textContent = data.length;
    
    summaryDiv.style.display = 'block';
    summaryDiv.classList.add('ms-3'); // Add margin to the left
  } else {
    summaryDiv.style.display = 'none';
  }
}
  async intializeAggrid(tabName, TopView, cmpid) {
    console.log(tabName, cmpid);
    await sleep(1500);
    const el = document.querySelector("loading-spinner");
this.currentTab = tabName;
  console.log("Current tab set to:", this.currentTab);
    this.fixGridHeight();
    
    // Also add resize event listener
    window.addEventListener('resize', () => {
      this.fixGridHeight();
    });

    // Show the loading overlay
    window.gridApi.showLoadingOverlay();
    this.initialzeGridtopPagination();
    // Get the totals summary row element
  const totalsRow = document.getElementById('totalsSummaryRow');
  const rmDropdownContainer = document.getElementById("rmDropdownContainer")
  if (totalsRow) {
    totalsRow.style.display = 'none';
  }
  if (rmDropdownContainer) {
    rmDropdownContainer.style.display = 'none';
  }
  
  
  // Only show totals summary for specific tabs
  if (tabName === "Current-Month-Target" || tabName === "Current-Month-Achievement") {
    if (totalsRow) {
      totalsRow.style.display = 'block';
    }
    if (rmDropdownContainer) {
    rmDropdownContainer.style.display = 'block';
  }
  }
    let params = {
      pageno: window.currentpage,
      perpagecount: 200,
      searchText: "",
    };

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
      catch (error) {
        console.log(error);
      }
    }

    // In your intializeAggrid method
    // else if(tabName === "Current-Month-Achievement" && !TopView) {
    //   params = {
    //     ...params,
    //     perpagecount: 200,
    //   }
    //   this.columnDefs = columnDefsForProjections;
    //   try {
    //     // Call with proper parameters
    //     let data = await this.RMApi.fetchReceivableProjection({
    //       pageno: 1,
    //       perpagecount: 200,
    //       searchText: params.searchText || "",
    //       companyid: cmpid || ""
    //     });

    //     console.log("Projection data received:", data);

    //     const userInfo = await this.RMApi.getUserInfo();
    //     if (!userInfo) {
    //       console.error("User info not loaded");
    //       return;
    //     }
    // console.log("userInfo", userInfo)
    //     // Format the data for filterByRole
    //     const formattedData = {
    //       data: data.data || [],
    //       count: data.totalCount || data.count || 0
    //     };

    //     const filteredData = this.filterByRoleForProjection(formattedData, userInfo);

    //     console.log("Filtered data for projection:", filteredData);

    //     window.totalrow = filteredData.count;
    //     this.rowdata = this.mcmDao.convertToProjectionData(filteredData.data);

    //     window.gridApi?.setGridOption("rowData", this.rowdata);
    //     window.gridApi?.setGridOption("columnDefs", this.columnDefs);

    //     window.gridApi?.hideOverlay();
    //     el.hide();

    //     this.intializepaginationstatussDetails();
    //     this.initializesavedFilters();
    //   }
    //   catch(error) {
    //     console.error("Error in Current-Month-Achievement:", error);
    //   }
    // }

    // In your tab switch logic:

    // else if (tabName === "Current-Month-Target" && !TopView) {
    //   params = {
    //     ...params,
    //     perpagecount: 200,
    //   };
    //   this.columnDefs = columnDefsForProjections;

    //   try {
    //     // Show totals section (in case it was hidden)
    //     const totalsRow = document.getElementById('totalsSummaryRow');
    //     if (totalsRow) totalsRow.style.display = 'block';

    //     // Fetch projection data
    //     // let data = await this.RMApi.fetchReceivableProjection({
    //     //   pageno: 1,
    //     //   perpagecount: 200,
    //     //   searchText: params.searchText || "",
    //     //   companyid: cmpid || ""
    //     // });
    // const data = await this.RMApi.allTodayAlertData();
    //     console.log("Raw projection data received:", data);

    //     const userInfo = await this.RMApi.getUserInfo();
    //     if (!userInfo) {
    //       console.error("User info not loaded");
    //       return;
    //     }

    //     // Format the data for role-based filtering
    //     const formattedData = {
    //       data: data || [],
    //       count: data.length || 0
    //     };

    //     // Apply role-based filtering first
    //     const roleFilteredData = this.filterByRoleForProjection(formattedData, userInfo);
    //     console.log("After role filtering:", roleFilteredData);

    //     // --- Date Ranges Setup ---
    //     const today = new Date();
    //     const currentYear = today.getFullYear();
    //     const currentMonth = today.getMonth(); // 0-indexed

    //     const getMonthOffsetDate = (offset) => new Date(currentYear, currentMonth + offset, 1);

    //     console.log("getMonthOffsetDate", {
    //         "currentYear": currentYear,
    //         "currentMonth": currentMonth,
    //         "getMonthOffsetDate": getMonthOffsetDate(),

    //       })

    //     const last2MonthsStart = getMonthOffsetDate(-2);
    //     const last2MonthsEnd = getMonthOffsetDate(-1);
    //     last2MonthsEnd.setMonth(last2MonthsEnd.getMonth() + 1);
    //     last2MonthsEnd.setDate(0); // last day of previous month

    //     const currentMonthStart = getMonthOffsetDate(0);
    //     const currentMonthEnd = new Date(currentYear, currentMonth + 1, 0);

    //     const nextMonthStart = getMonthOffsetDate(1);
    //     const nextMonthEnd = new Date(currentYear, currentMonth + 2, 0);
    // console.log("last2MonthsStart", {
    //         "last2MonthsStart": last2MonthsStart,
    //         "last2MonthsEnd": last2MonthsEnd,
    //         "currentMonthEnd": currentMonthEnd,
    //         "nextMonthStart": nextMonthStart,
    //         "nextMonthEnd": nextMonthEnd,
    //       })
    //     // --- Filter Logic ---
    //     const targetFilteredData = roleFilteredData.data.filter(item => {
    //       if (!item.Projection_Date) return false;
    //       const projDate = this.parseProjectionDate(item.Projection_Date);
    // console.log("projDate", {
    //         "projDate": projDate,
    //         "currentMonth": currentMonth,
    //         "getMonthOffsetDate": getMonthOffsetDate(),

    //       })
    //       // Last 2 months: only unpaid
    //       if (projDate >= last2MonthsStart && projDate <= last2MonthsEnd) {
    //         const serviceAmount = parseFloat(item.Service_Amount) || 0;
    //         const paidAmount = parseFloat(item.Paid_Amount) || 0;
    //         const paidDiscount = parseFloat(item.Paid_Discount_Amount) || 0;
    //         const totalPaid = paidAmount + paidDiscount;

    //         if (serviceAmount === 0) return false;
    //         if (Math.abs(serviceAmount - totalPaid) < 0.01) return false; // fully paid
    //         return true;
    //       }

    //       // Current or next month: include all
    //       if ((projDate >= currentMonthStart && projDate <= currentMonthEnd) ||
    //           (projDate >= nextMonthStart && projDate <= nextMonthEnd)) {
    //         return true;
    //       }

    //       return false;
    //     });

    //     console.log("Target tab filtered data:", targetFilteredData);
    //     window.totalrow = targetFilteredData.length;

    //     // Convert data for grid
    //     this.rowdata = this.mcmDao.convertToProjectionData(targetFilteredData);

    //     // Update grid
    //     window.gridApi?.setGridOption("rowData", this.rowdata);
    //     window.gridApi?.setGridOption("columnDefs", this.columnDefs);
    //     window.gridApi?.hideOverlay();
    //     el.hide();

    //     // Initialize pagination and saved filters
    //     this.intializepaginationstatussDetails();
    //     this.initializesavedFilters();
    //   }
    //   catch (error) {
    //     console.error("Error in Current-Month-Target:", error);
    //     const totalsRow = document.getElementById('totalsSummaryRow');
    //     if (totalsRow) totalsRow.style.display = 'none';
    //   }
    // }
    // else if (tabName === "Current-Month-Achievement" && !TopView) {
    //   params = {
    //     ...params,
    //     perpagecount: 200,
    //   }
    //   this.columnDefs = columnDefsForProjections;

    //   try {
    //     // Show totals section
    //     const totalsRow = document.getElementById('totalsSummaryRow');
    //     if (totalsRow) totalsRow.style.display = 'block';

    //      const data = await this.RMApi.allTodayAlertData();
    //   console.log("data2", data)

    //     // Call fetchReceivableProjection for both tabs
    //     // let data = await this.RMApi.fetchReceivableProjection({
    //     //   pageno: 1,
    //     //   perpagecount: 200,
    //     //   searchText: params.searchText || "",
    //     //   companyid: cmpid || ""
    //     // });

    //     // console.log("dataasss:", data)
    //     console.log("Raw projection data received:", data);
    //     console.log("Total records from API:", data.length);

    //     const userInfo = await this.RMApi.getUserInfo();
    //     if (!userInfo) {
    //       console.error("User info not loaded");
    //       return;
    //     }
    //     console.log("userInfo", userInfo);

    //     // Format the data for filterByRole
    //     const formattedData = {
    //       data: data || [],
    //       count: data.length || 0
    //     };

    //     // Apply role-based filtering first
    //     const roleFilteredData = this.filterByRoleForProjection(formattedData, userInfo);


    //     console.log("After role filtering:", roleFilteredData);
    //     console.log("Records after role filtering:", roleFilteredData.data?.length);

    //     // For Current-Month-Achievement: Filter for current month only with payments
    //     const today = new Date();
    //     const currentYear = today.getFullYear();
    //     const currentMonth = today.getMonth(); // March = 2 (0-based: Jan=0, Feb=1, Mar=2)

    //     console.log("Current Date Info:", {
    //       today: today.toString(),
    //       currentYear: currentYear,
    //       currentMonth: currentMonth,
    //       currentMonthName: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][currentMonth]
    //     });

    //     const parseDate = (dateStr) => {
    //       if (!dateStr) return null;

    //       const months = {
    //         "Jan": 0, "Feb": 1, "Mar": 2, "Apr": 3, "May": 4, "Jun": 5,
    //         "Jul": 6, "Aug": 7, "Sep": 8, "Oct": 9, "Nov": 10, "Dec": 11
    //       };

    //       const parts = dateStr.split('-');
    //       if (parts.length !== 3) return null;

    //       const day = parseInt(parts[0]);
    //       const month = months[parts[1]];
    //       const year = parseInt(parts[2]);

    //       if (isNaN(day) || month === undefined || isNaN(year)) return null;

    //       return new Date(year, month, day);
    //     };

    //     // First, let's see all March 2026 records before filtering by payment
    //     const allMarchRecords = roleFilteredData.data.filter(item => {
    //       if (!item.Projection_Date) return false;

    //       const projectionDate = parseDate(item.Projection_Date);
    //       if (!projectionDate) {
    //         console.log("Failed to parse date:", item.Projection_Date);
    //         return false;
    //       }

    //       const projectionMonth = projectionDate.getMonth();
    //       const projectionYear = projectionDate.getFullYear();

    //       return (projectionYear === currentYear && projectionMonth === currentMonth);
    //     });

    //     console.log("All March 2026 records before payment filter:", allMarchRecords.length);
    //     if (allMarchRecords.length > 0) {
    //       console.log("Sample March records:", allMarchRecords.slice(0, 3).map(item => ({
    //         Projection_Date: item.Projection_Date,
    //         Projection_Status: item.Projection_Status,
    //         Paid_Amount: item.Paid_Amount,
    //         Company_Name: item.Company_Name
    //       })));
    //     } else {
    //       console.log("No March 2026 records found in the data");

    //       // Let's check what months we DO have
    //       const monthsAvailable = new Set();
    //       roleFilteredData.data.forEach(item => {
    //         if (item.Projection_Date) {
    //           const date = parseDate(item.Projection_Date);
    //           if (date) {
    //             monthsAvailable.add(`${date.getFullYear()}-${date.getMonth()}`);
    //           }
    //         }
    //       });
    //       console.log("Months available in data:", Array.from(monthsAvailable).sort());
    //     }

    //     const achievementFilteredData = roleFilteredData.data.filter(item => {
    //       if (!item.Projection_Date) return false;

    //       const projectionDate = parseDate(item.Projection_Date);
    //       if (!projectionDate) return false;

    //       const projectionMonth = projectionDate.getMonth();
    //       const projectionYear = projectionDate.getFullYear();

    //       // Check if projection date is in current month
    //       const isCurrentMonth = (projectionYear === currentYear && projectionMonth === currentMonth);

    //       if (!isCurrentMonth) return false;

    //       // Check if there's any payment made
    //       const paidAmount = parseFloat(item.Paid_Amount) || 0;
    //       const paidDiscount = parseFloat(item.Paid_Discount_Amount) || 0;
    //       const totalPaid = paidAmount + paidDiscount;

    //       if (totalPaid > 0) {
    //         return true; // Has some payment
    //       }

    //       return false; // No payment
    //     });

    //     console.log("Achievement tab filtered data (with payments):", achievementFilteredData.length);
    //     console.log("Records with payments in March:", achievementFilteredData.length);

    //     window.totalrow = achievementFilteredData.length;

    //     // Convert the data
    //     this.rowdata = this.mcmDao.convertToProjectionData(achievementFilteredData);
    //     // Update the totals display
    //         if (this.rowdata?.totals) {
    //           this.updateProjectionTotals(this.rowdata?.totals);
    //         }

    //     window.gridApi?.setGridOption("rowData", this.rowdata);
    //     window.gridApi?.setGridOption("columnDefs", this.columnDefs);

    //     window.gridApi?.hideOverlay();
    //     el.hide();

    //     this.intializepaginationstatussDetails();
    //     this.initializesavedFilters();
    //   }
    //   catch (error) {
    //     console.error("Error in Current-Month-Achievement:", error);
    //     const totalsRow = document.getElementById('totalsSummaryRow');
    //     if (totalsRow) totalsRow.style.display = 'none';
    //   }
    // }
    // else if (tabName === "Current-Month-Target" && !TopView) {
    //   params = {
    //     ...params,
    //     perpagecount: 200,
    //   };
    //   this.columnDefs = columnDefsForProjections;

    //   try {
    //     // Show totals section (in case it was hidden)
    //     const totalsRow = document.getElementById('totalsSummaryRow');
    //     if (totalsRow) totalsRow.style.display = 'block';

    //     const data = await this.RMApi.getTargetedProjectionsData();
    //     console.log("Raw projection data received:", data);

    //     const userInfo = await this.RMApi.getUserInfo();
    //     if (!userInfo) {
    //       console.error("User info not loaded");
    //       return;
    //     }

    //     // Format the data for role-based filtering
    //     const formattedData = {
    //       data: data || [],
    //       count: data.length || 0
    //     };

    //     // Apply role-based filtering first
    //     const roleFilteredData = this.filterByRoleForProjection(formattedData, userInfo);
    //     console.log("After role filtering:", roleFilteredData);

    //     // --- Date Ranges Setup ---
    //     const today = new Date();
    //     const currentYear = today.getFullYear();
    //     const currentMonth = today.getMonth(); // 0-indexed

    //     const getMonthOffsetDate = (offset) => new Date(currentYear, currentMonth + offset, 1);

    //     const last2MonthsStart = getMonthOffsetDate(-2);
    //     const last2MonthsEnd = new Date(currentYear, currentMonth, 0); // Last day of previous month

    //     const currentMonthStart = getMonthOffsetDate(0);
    //     const currentMonthEnd = new Date(currentYear, currentMonth + 1, 0);

    //     const nextMonthStart = getMonthOffsetDate(1);
    //     const nextMonthEnd = new Date(currentYear, currentMonth + 2, 0);

    //     console.log("Date Ranges:", {
    //       last2Months: `${last2MonthsStart.toDateString()} to ${last2MonthsEnd.toDateString()}`,
    //       currentMonth: `${currentMonthStart.toDateString()} to ${currentMonthEnd.toDateString()}`,
    //       nextMonth: `${nextMonthStart.toDateString()} to ${nextMonthEnd.toDateString()}`
    //     });

    //     // --- Parse Date Function ---
    //     const parseProjectionDate = (dateStr) => {
    //       if (!dateStr) return null;

    //       const months = {
    //         "Jan": 0, "Feb": 1, "Mar": 2, "Apr": 3, "May": 4, "Jun": 5,
    //         "Jul": 6, "Aug": 7, "Sep": 8, "Oct": 9, "Nov": 10, "Dec": 11
    //       };

    //       const parts = dateStr.split('-');
    //       if (parts.length !== 3) return null;

    //       const day = parseInt(parts[0]);
    //       const month = months[parts[1]];
    //       const year = parseInt(parts[2]);

    //       if (isNaN(day) || month === undefined || isNaN(year)) return null;

    //       return new Date(year, month, day);
    //     };

    //     // --- Filter Logic for Target Tab ---
    //     const targetFilteredData = roleFilteredData.data.filter(item => {
    //       if (!item.Projection_Date) return false;
    //       const projDate = parseProjectionDate(item.Projection_Date);
    //       if (!projDate) return false;

    //       // Last 2 months: only unpaid
    //       if (projDate >= last2MonthsStart && projDate <= last2MonthsEnd) {
    //         const serviceAmount = parseFloat(item.Service_Amount) || 0;
    //         const paidAmount = parseFloat(item.Paid_Amount) || 0;
    //         const paidDiscount = parseFloat(item.Paid_Discount_Amount) || 0;
    //         const totalPaid = paidAmount + paidDiscount;

    //         if (serviceAmount === 0) return false;
    //         if (Math.abs(serviceAmount - totalPaid) < 0.01) return false; // fully paid
    //         return true;
    //       }

    //       // Current or next month: include all
    //       if ((projDate >= currentMonthStart && projDate <= currentMonthEnd) ||
    //           (projDate >= nextMonthStart && projDate <= nextMonthEnd)) {
    //         return true;
    //       }

    //       return false;
    //     });

    //     console.log("Target tab filtered data:", targetFilteredData);
    //     window.totalrow = targetFilteredData.length;

    //     // Calculate totals for Target tab
    //     const totals = this.calculateProjectionTotals(targetFilteredData, {
    //       last2MonthsStart,
    //       last2MonthsEnd,
    //       currentMonthStart,
    //       currentMonthEnd,
    //       nextMonthStart,
    //       nextMonthEnd
    //     }, parseProjectionDate);

    //     console.log("Target tab totals:", totals);

    //     // Update the totals display
    //     this.updateProjectionTotals(totals);

    //     // Convert data for grid
    //     this.rowdata = this.mcmDao.convertToProjectionData(targetFilteredData);

    //     // Update grid
    //     window.gridApi?.setGridOption("rowData", this.rowdata);
    //     window.gridApi?.setGridOption("columnDefs", this.columnDefs);
    //     window.gridApi?.hideOverlay();
    //     el.hide();

    //     // Initialize pagination and saved filters
    //     this.intializepaginationstatussDetails();
    //     this.initializesavedFilters();
    //   }
    //   catch (error) {
    //     console.error("Error in Current-Month-Target:", error);
    //     const totalsRow = document.getElementById('totalsSummaryRow');
    //     if (totalsRow) totalsRow.style.display = 'none';
    //   }
    // }
    else if (tabName === "Current-Month-Target" && !TopView) {
      params = {
        ...params,
        perpagecount: 200,
      };
      this.columnDefs = columnDefsForProjections;

      try {
        // Show totals section (in case it was hidden)
        const totalsRow = document.getElementById('totalsSummaryRow');
        if (totalsRow) totalsRow.style.display = 'block';

        const data = await this.RMApi.getTargetedProjectionsData();
        console.log("Raw projection data received:", data);

        const userInfo = await this.RMApi.getUserInfo();
        if (!userInfo) {
          console.error("User info not loaded");
          return;
        }

        // Format the data for role-based filtering
        const formattedData = {
          data: data || [],
          count: data.length || 0
        };

        // Apply role-based filtering first
        const roleFilteredData = this.filterByRoleForProjection(formattedData, userInfo);
        console.log("After role filtering:", roleFilteredData);
await this.initializeReceivableManagerDropdown(roleFilteredData.data);
        // --- Date Ranges Setup ---
        const today = new Date();
        const currentYear = today.getFullYear();
        const currentMonth = today.getMonth(); // 0-indexed

        const getMonthOffsetDate = (offset) => new Date(currentYear, currentMonth + offset, 1);

        // Last 2 months: from first day of month-2 to last day of month-1
        const last2MonthsStart = getMonthOffsetDate(-2);
        const last2MonthsEnd = new Date(currentYear, currentMonth, 0); // Last day of previous month

        // Current month: from first day to last day of current month
        const currentMonthStart = getMonthOffsetDate(0);
        const currentMonthEnd = new Date(currentYear, currentMonth + 1, 0);

        // Next month: from first day to last day of next month
        const nextMonthStart = getMonthOffsetDate(1);
        const nextMonthEnd = new Date(currentYear, currentMonth + 2, 0);

        console.log("Date Ranges:", {
          last2Months: `${last2MonthsStart.toDateString()} to ${last2MonthsEnd.toDateString()}`,
          currentMonth: `${currentMonthStart.toDateString()} to ${currentMonthEnd.toDateString()}`,
          nextMonth: `${nextMonthStart.toDateString()} to ${nextMonthEnd.toDateString()}`
        });

        // --- Parse Date Function ---
        const parseProjectionDate = (dateStr) => {
          if (!dateStr) return null;

          const months = {
            "Jan": 0, "Feb": 1, "Mar": 2, "Apr": 3, "May": 4, "Jun": 5,
            "Jul": 6, "Aug": 7, "Sep": 8, "Oct": 9, "Nov": 10, "Dec": 11
          };

          const parts = dateStr.split('-');
          if (parts.length !== 3) return null;

          const day = parseInt(parts[0]);
          const month = months[parts[1]];
          const year = parseInt(parts[2]);

          if (isNaN(day) || month === undefined || isNaN(year)) return null;

          return new Date(year, month, day);
        };

        // --- Filter Logic for Target Tab ---
        const targetFilteredData = roleFilteredData.data.filter(item => {
          if (!item.Projection_Date) return false;
          const projDate = parseProjectionDate(item.Projection_Date);
          if (!projDate) return false;

          // Calculate total paid amount
          const serviceAmount = parseFloat(item.Service_Amount) || 0;
          const paidAmount = parseFloat(item.Paid_Amount) || 0;
          const paidDiscount = parseFloat(item.Paid_Discount_Amount) || 0;
          const totalPaid = paidAmount + paidDiscount;

          // Check if record is fully paid
          const isFullyPaid = (item.Projection_Status === "Fully Paid") ||
            (serviceAmount > 0 && Math.abs(serviceAmount - totalPaid) < 0.01);

          // Last 2 months: only include if NOT fully paid
          if (projDate >= last2MonthsStart && projDate <= last2MonthsEnd) {
            if (serviceAmount === 0) return false; // Skip zero amount
            if (isFullyPaid) return false; // EXCLUDE fully paid records
            return true; // Include unpaid/partially paid
          }

          // Current month: include all records (including fully paid)
          if (projDate >= currentMonthStart && projDate <= currentMonthEnd) {
            return true;
          }

          // Next month: include all records (including fully paid)
          if (projDate >= nextMonthStart && projDate <= nextMonthEnd) {
            return true;
          }

          return false;
        });

        console.log("Target tab filtered data:", targetFilteredData);
        console.log("Target tab record counts by status:",
          targetFilteredData.reduce((acc, item) => {
            acc[item.Projection_Status] = (acc[item.Projection_Status] || 0) + 1;
            return acc;
          }, {})
        );

        window.totalrow = targetFilteredData.length;

        const totals = this.calculateProjectionTotals(targetFilteredData, {
          last2MonthsStart,
          last2MonthsEnd,
          currentMonthStart,
          currentMonthEnd,
          nextMonthStart,
          nextMonthEnd
        }, parseProjectionDate);
        this.updateProjectionTotals(totals);

        // Convert data for grid
        this.rowdata = this.mcmDao.convertToProjectionData(targetFilteredData);

        // Update grid
        window.gridApi?.setGridOption("rowData", this.rowdata);
        window.gridApi?.setGridOption("columnDefs", this.columnDefs);
        window.gridApi.setGridOption("rowHeight", 60);
        
        window.gridApi?.hideOverlay();
        el.hide();

        // Initialize pagination and saved filters
        this.intializepaginationstatussDetails();
        this.initializesavedFilters();
      }
      catch (error) {
        console.error("Error in Current-Month-Target:", error);
        const totalsRow = document.getElementById('totalsSummaryRow');
        if (totalsRow) totalsRow.style.display = 'none';
      }
    }
    else if (tabName === "Current-Month-Achievement" && !TopView) {
      params = {
        ...params,
        perpagecount: 200,
      }
      this.columnDefs = columnDefsForProjections;

      try {
        // Show totals section
        const totalsRow = document.getElementById('totalsSummaryRow');
        if (totalsRow) totalsRow.style.display = 'block';

        const data = await this.RMApi.getTargetedProjectionsData();
        console.log("Raw projection data received:", data);

        const userInfo = await this.RMApi.getUserInfo();
        if (!userInfo) {
          console.error("User info not loaded");
          return;
        }

        // Format the data for filterByRole
        const formattedData = {
          data: data || [],
          count: data.length || 0
        };

        // Apply role-based filtering first
        const roleFilteredData = this.filterByRoleForProjection(formattedData, userInfo);
        console.log("After role filtering:", roleFilteredData);
        await this.initializeReceivableManagerDropdown(roleFilteredData.data);

        // --- Date Ranges Setup ---
        const today = new Date();
        const currentYear = today.getFullYear();
        const currentMonth = today.getMonth();

        const getMonthOffsetDate = (offset) => new Date(currentYear, currentMonth + offset, 1);

        const last2MonthsStart = getMonthOffsetDate(-2);
        const last2MonthsEnd = new Date(currentYear, currentMonth, 0);

        const currentMonthStart = getMonthOffsetDate(0);
        const currentMonthEnd = new Date(currentYear, currentMonth + 1, 0);

        const nextMonthStart = getMonthOffsetDate(1);
        const nextMonthEnd = new Date(currentYear, currentMonth + 2, 0);

        console.log("Current Date Info:", {
          today: today.toString(),
          currentYear: currentYear,
          currentMonth: currentMonth,
          currentMonthName: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][currentMonth]
        });

        const parseDate = (dateStr) => {
          if (!dateStr) return null;

          const months = {
            "Jan": 0, "Feb": 1, "Mar": 2, "Apr": 3, "May": 4, "Jun": 5,
            "Jul": 6, "Aug": 7, "Sep": 8, "Oct": 9, "Nov": 10, "Dec": 11
          };

          const parts = dateStr.split('-');
          if (parts.length !== 3) return null;

          const day = parseInt(parts[0]);
          const month = months[parts[1]];
          const year = parseInt(parts[2]);

          if (isNaN(day) || month === undefined || isNaN(year)) return null;

          return new Date(year, month, day);
        };

        // Filter for achievement tab (current month with payments)
        const achievementFilteredData = roleFilteredData.data.filter(item => {
          if (!item.Projection_Date) return false;

          const projectionDate = parseDate(item.Projection_Date);
          if (!projectionDate) return false;

          const projectionMonth = projectionDate.getMonth();
          const projectionYear = projectionDate.getFullYear();

          // Check if projection date is in current month
          const isCurrentMonth = (projectionYear === currentYear && projectionMonth === currentMonth);

          if (!isCurrentMonth) return false;

          // Check if there's any payment made
          const paidAmount = parseFloat(item.Paid_Amount) || 0;
          const paidDiscount = parseFloat(item.Paid_Discount_Amount) || 0;
          const totalPaid = paidAmount + paidDiscount;

          return totalPaid > 0; // Has some payment
        });

        console.log("Achievement tab filtered data (with payments):", achievementFilteredData.length);

        window.totalrow = achievementFilteredData.length;

        const totals = this.calculateProjectionTotals(achievementFilteredData, {
          last2MonthsStart,
          last2MonthsEnd,
          currentMonthStart,
          currentMonthEnd,
          nextMonthStart,
          nextMonthEnd
        }, parseDate);
        this.updateProjectionTotals(totals);

        // Convert the data
        this.rowdata = this.mcmDao.convertToProjectionData(achievementFilteredData);

        window.gridApi?.setGridOption("rowData", this.rowdata);
        window.gridApi?.setGridOption("columnDefs", this.columnDefs);
        window.gridApi.setGridOption("rowHeight", 60);

        window.gridApi?.hideOverlay();
        el.hide();

        this.intializepaginationstatussDetails();
        this.initializesavedFilters();
      }
      catch (error) {
        console.error("Error in Current-Month-Achievement:", error);
        const totalsRow = document.getElementById('totalsSummaryRow');
        if (totalsRow) totalsRow.style.display = 'none';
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
            const followUpDateStr = item.Follow_Up_Receivable_Manager_Date;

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
              const isNotFuture = followUpDate < currentDate;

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

        defaultGridFilterForNoFutureAlerts(this.getgridFiltercout.bind(this));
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
       
        this.rowdata = this.mcmDao.converttoFollowupGrdiData(data.data);
        console.log(this.rowdata)
        window.totalrow = data.count;
 console.log("username", window.username)
  console.log("data", data)
        window.gridApi?.setGridOption("rowData", this.rowdata);
        window.gridApi?.setGridOption("columnDefs", this.columnDefs);
        window.gridApi.setGridOption("rowHeight", 60);
        window.gridApi.setGridOption("groupDisplayType", "multipleColumns");

        window.gridApi?.hideOverlay();
        const filterRow = document.querySelector('#filterrow');
        console.log("filterRow", filterRow)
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
        this.rowdata = this.mcmDao.converttoFollowupGrdiData(data.data);
        console.log(this.rowdata)
        window.totalrow = data.count;

        window.gridApi?.setGridOption("rowData", this.rowdata);
        window.gridApi?.setGridOption("columnDefs", this.columnDefs);
        window.gridApi.setGridOption("rowHeight", 60);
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

        window.gridApi?.setGridOption("rowData", this.rowdata);
        window.gridApi?.setGridOption("columnDefs", this.columnDefs);
        window.gridApi.setGridOption("rowHeight", 60);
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
