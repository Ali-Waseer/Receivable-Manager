var columnDefsForFollowupsGrouped = [
  {
      // This column is correctly configured for grouping, but is hidden.
      // AG Grid will automatically apply the grouping to the first visible column.
      rowGroup: true, 
      field: "dueDateOnly",
      hide: true,
      headerName:"Due Date",
      width: 150,
  },
   
  {
      headerName: "Actions",
      field: "actions",
      width: 200,
      filter: false, // The filter is unnecessary for a non-data column

      // This is the key change. We check if params.data exists before trying to access it.
      cellRenderer: function (params) {
        // Only render buttons if this is a leaf node (a normal data row).
        // Grouping rows will not have a 'data' property.
        if (params.data) {
            console.log(params);
            const sharedata = {
              id: params.data.id,
              Followup_Status: params.data.Followup_Status,
              Company_Id: params.data.Company_ID,
              Company_Name: params.data.Company_Name,
              Followup_Type: params.data.Followup_Type,
              Followup: params.data.Follow_Up,
              Due_date: params.data.Due_Date,
              Comment: params.data.Comments,
              owner: params.data.owner,
              TopView: "Follow-Up"
            };
            
            console.log(params.data.owner_email);
            // This check now functions as intended, returning null for non-owners.
            if (params.data.owner_email !== window.username) {
                return null; // Return nothing if the user is not the owner
            }
            return `<div>${generateActionButtonsFollowUp({ ...sharedata })}</div>`;
        }
        // If params.data does not exist, this is a group row.
        // Return an empty string or null to avoid rendering anything.
        return '';
      }
  },
  {
      headerName: "Company Id",
      field: "Company_ID",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 150,
  },
  {
    headerName: "Company Name",
    field: "Company_Name",
    sortable: true,
    filter: "agTextColumnFilter",
    width: 150,
  },
  {
      headerName: "Followup Date",
      field: "Followup_Date",
      sortable: true,
      filter: "agDateColumnFilter",
      width: 150,
  },
  {
      headerName: "Followup Type",
      field: "Followup_Type",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 180,
  },
  
  {
      headerName: "Follow up",
      field: "Follow_Up",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 200,
  },
  {
      headerName: "Followup Status",
      field: "Followup_Status",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 180,
  },
  {
      headerName: "Created By",
      field: "Created_By",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 170,
  },
  {
      headerName: "Created By UserType",
      field: "Created_By_UserType",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 200,
  },
  {
      headerName: "Comments",
      field: "Comments",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 250,
  },
  {
      headerName: "Employee Name",
      field: "Employee_Name",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 250,
  }
];
