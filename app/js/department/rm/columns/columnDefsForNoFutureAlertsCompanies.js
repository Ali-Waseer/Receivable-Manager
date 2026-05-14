var columnDefsForNoFutureAlertsCompanies = [
    {
      headerName: "S #",
      field: "serialNumber",
      sortable: true,
      filter: "agNumberColumnFilter",
      width: 100,
      minWidth: 100,
    },

    {
      headerName: "ID",
      field: "id",
      hide: true,
      suppressToolPanel: true,
      width: 200,
      minWidth: 200,
    },

    {
      headerName: "Company ID",
      field: "Company_ID",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 150,
      minWidth: 150,
    },
    {
      headerName: "Company Name",
      field: "Company_Name",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 200,
      minWidth: 200,
    },
    {
  headerName: "Last Followup Date",
  field: "Last_Follow_Up_Date",
 
  // ✅ Converts timestamp to Date object — enables AG Grid date filter
  valueGetter: (params) => {
    const val = params.data?.Last_Follow_Up_Date;
    if (!val || val === "Invalid Number") return null;
    const ts = parseInt(val);
    return isNaN(ts) ? null : new Date(ts);
  },
 
  // ✅ Shows readable date in the cell
  valueFormatter: (params) => {
    if (!params.value) return "";
    return params.value instanceof Date
      ? params.value.toLocaleDateString("en-GB") // e.g. 23/08/2025
      : "";
  },
 
  filter: "agDateColumnFilter",
 
  filterParams: {
    // ✅ Tell AG Grid how to read the cell value for filtering
    comparator: (filterDate, cellValue) => {
      if (!cellValue) return -1;
      const cellDate = cellValue instanceof Date ? cellValue : new Date(parseInt(cellValue));
      if (isNaN(cellDate.getTime())) return -1;
 
      const f = filterDate.getTime();
      const c = new Date(cellDate.toDateString()).getTime(); // strip time
 
      if (c < f) return -1;
      if (c > f) return 1;
      return 0;
    }
  }
},
     
     {
      headerName: "Last Followup",
      field: "Last_Followup",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 170,
      minWidth: 170,
    },
     {
      headerName: "Parent Company",
      field: "Parent_Company",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 170,
      minWidth: 170,
    },
    {
      headerName: "Company Category",
      field: "Company_Category",
      sortable: true,
      filter: true,
      width: 180,
      minWidth: 180,
    },
    {
      headerName: "Company Type",
      field: "Company_Type",
      sortable: true,
      filter: true,
      width: 150,
      minWidth: 150,
    },
    {
      headerName: "Recurring",
      field: "Reccuring",
      sortable: true,
      filter: true,
      width: 150,
      minWidth: 150,
    },
    {
      headerName: "State",
      field: "State_Name",
      sortable: true,
      filter: true,
      width: 150,
      minWidth: 150,
    },
    {
      headerName: "Formation Type",
      field: "Formation_Type",
      sortable: true,
      filter: true,
      width: 150,
      minWidth: 150,
    },
    {
      headerName: "Legal Type",
      field: "Legal_Type",
      sortable: true,
      filter: true,
      width: 150,
      minWidth: 150,
    },
    {
      headerName: "Consultant",
      field: "Consultant_Name",
      sortable: true,
      filter: true,
      width: 170,
      minWidth: 170,
    },
    {
      headerName: "RM Name",
      field: "RM_Name",
      sortable: true,
      filter: true,
      width: 170,
      minWidth: 170,
    },
    {
      headerName: "Referral Source",
      field: "Referral_Source",
      sortable: true,
      filter: true,
      width: 170,
      minWidth: 170,
    },
    {
      headerName: "Client Manager",
      field: "Client_Manager_Name",
      sortable: true,
      filter: true,
      width: 170,
      minWidth: 170,
    },
    {
      headerName: "Client Manager Tax",
      field: "Client_Manager_Tax",
      sortable: true,
      filter: true,
      width: 170,
      minWidth: 170,
    },
      {
      headerName: "Inquiry ID",
      field: "Inquiry_Id",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 150,
      minWidth: 150,
    },
    {
        headerName: "Projection",
        field:"Projection_Status",
        sortable: true,
        filter: true,
        width: 150,
        minWidth: 150,
    },
    {
      headerName: "License Issue Date",
      field: "Lisence_Issue_Date",
      sortable: true,
      filter: "agDateColumnFilter",
      width: 170,
      minWidth: 170,
    },
    {
      headerName: "License Expiry Date",
      field: "License_Expiry_Date",
      sortable: true,
      filter: "agDateColumnFilter",
      width: 170,
      minWidth: 170,
    },
    {
      headerName: "Company Status",
      field: "Company_Status",
      sortable: true,
      filter: true,
      width: 150,
      minWidth: 150,
    },
    {
      headerName: "Contacted By",
      field: "Contacted_By",
      sortable: true,
      filter: true,
      width: 150,
      minWidth: 150,
    },
    {
      headerName: "Company Age",
      field: "Company_Age",
      sortable: true,
      filter: true,
      width: 150,
      minWidth: 150,
    },
    {
      headerName: "Sponsor Name",
      field: "Sponsor_Name",
      sortable: true,
      filter: true,
      width: 150,
      minWidth: 150,
    },
    {
      headerName: "Created Date",
      field: "Created_Date",
      sortable: true,
      filter: "agDateColumnFilter",
      width: 150,
      minWidth: 150,
    },
    {
      headerName: "Joining Date",
      field: "Joining_Date",
      sortable: true,
      filter: "agDateColumnFilter",
      width: 150,
      minWidth: 150,
    },
    {
      headerName: "Last Modified",
      field: "Last_Modified_Date_By",
      sortable: true,
      filter: "agDateColumnFilter",
      width: 170,
      minWidth: 150,
    },
    {
      headerName: "Referral Source",
      field: "Referral_Source_Name",
      sortable: true,
      filter: true,
      width: 150,
      minWidth: 150,
    },
    {
      headerName: "Lead Source",
      field: "Lead_Sourcem",
      sortable: true,
      filter: true,
      width: 150,
      minWidth: 150,
    },
    {
      headerName: "Service Type",
      field: "Service_Type",
      sortable: true,
      filter: true,
      width: 150,
      minWidth: 150,
    }
];
