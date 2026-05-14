var columnDefsForFollowupsGrouped = [
  {
      // This column is correctly configured for grouping, but is hidden.
      // AG Grid will automatically apply the grouping to the first visible column.
      rowGroup: true,
      field: "dueDateOnly",
      hide: true,
      headerName:"Due Date",
      width: 150,
      minWidth: 150,
  },

  {
      headerName: "Actions",
      field: "actions",
      width: 200,
      minWidth: 200,
      filter: false, // The filter is unnecessary for a non-data column

      cellRenderer: function (params) {
        // Group rows have no data - skip
        if (!params.data) return '';

        // Check ownership
        if (params.data.owner_email !== window.username) return '';

        // Check status
        const status = params.data.Followup_Status || '';
        if (status !== "Created" && !status.toLowerCase().includes("from")) return '';

        // Returns a DOM element with click listeners attached directly
        return generateActionButtonsFollowUp({
          id: params.data.id,
          Followup_Status: params.data.Followup_Status,
          Company_Id: params.data.Company_ID,
          Company_Name: params.data.Company_Name,
          Followup_Type: params.data.Followup_Type,
          Followup: params.data.Follow_Up,
          Due_date: params.data.Due_Date,
          Comment: params.data.Comments,
        });
      }
  },
  {
      headerName: "Company Id",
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
    width: 150,
    minWidth: 150,
  },
  {
      headerName: "Followup Date",
      field: "Followup_Date",
      sortable: true,
      filter: "agDateColumnFilter",
      width: 150,
      minWidth: 150,
  },
  {
      headerName: "Followup Type",
      field: "Followup_Type",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 180,
      minWidth: 150,
  },

  {
      headerName: "Follow up",
      field: "Follow_Up",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 200,
      minWidth: 200,
  },
  {
      headerName: "Followup Status",
      field: "Followup_Status",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 180,
      minWidth: 180,
  },
  {
      headerName: "Created By",
      field: "Created_By",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 170,
      minWidth: 170,
  },
  {
      headerName: "Created By UserType",
      field: "Created_By_UserType",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 200,
      minWidth: 200,
  },
  {
      headerName: "Comments",
      field: "Comments",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 250,
      minWidth: 250,
  },
  {
      headerName: "Employee Name",
      field: "Employee_Name",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 250,
      minWidth: 250,
  }
];
