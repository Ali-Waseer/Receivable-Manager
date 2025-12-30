var columnDefsForFollowups = [
    {
      headerName: "Sr #",
      field: "serialNumber",
      sortable: true,
    //  filter: "agNumberColumnFilter",
      width: 100,
    },
     {
      headerName: "Actions",
      field: "actions",
      width: 200,
      filter:"",
      cellRenderer: function (params) {
        console.log(params)
        const sharedata = {
          
          id: params.data.id,
          Followup_Status: params.data.Followup_Status,
          Company_Id : params.data.Company_ID,
Company_Name:params.data.Company_Name,
 Followup_Type: params.data.Followup_Type,
 Followup: params.data.Follow_Up,
 Due_date: params.data.Due_Date,
 Comment: params.data.Comments,
 owner:params.data.owner,
          //maintab: "Follow-Up"
          TopView: "Follow-Up"
        };
        console.log(params.data.owner_email)
        if(params.data.owner_email != window.username){
          return;
        }
        return `<div>${generateActionButtonsFollowUp({ ...sharedata })}</div>`;
      },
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
      headerName: "Due Date",
      //groupRow:true,
      field: "Due_Date",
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
      width: 300,
    },
    {
      headerName: "Followup Status",
      field: "Followup_Status",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 180,
    },
    
    {
      headerName: "Comments",
      field: "Comments",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 250,
    },
    {
      headerName:"Employee Name",
      field:"Employee_Name",
        sortable: true,
      filter: "agTextColumnFilter",
      width: 250,
    },
    
    {
      headerName: "Created By UserType",
      field: "Created_By_UserType",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 200,
    },
    

  ];

