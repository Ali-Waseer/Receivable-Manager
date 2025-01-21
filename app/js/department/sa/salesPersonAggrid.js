class SalesPersonAggrid {
  constructor() {
    this.rowdata = [];
    this.salesApi = new salesApi();

    this.saleDao = new msaDao();
  }
  async intializeAggrid(inquirytype) {
    let data = await this.salesApi.getMyInquiry();
    this.rowdata = this.saleDao.converttoGrdiData(data.data);

    window.gridApi?.setGridOption("rowData", this.rowdata);
  }
  columnDefs = [
    {
      headerName: "S #",
      field: "serialNumber",
      sortable: true,
      filter: true,
      width: 100,
    },

    {
      headerName: "Actions",
      field: "actions",
      sortable: true,
      filter: true,
      width: 350,
      cellRenderer: function (params) {
        const sharedata = {};
        sharedata.inquiryno = params.data.enquiryId;
        sharedata.isitAccepted = true;
        sharedata.canShowCallButton = true;
        sharedata.stage = "UnderProcess Hot";
        sharedata.pageno = 1;
        return `<div>${generateActionButtons({ ...sharedata })}</div>`;
      },
    },
    {
      headerName: "ENQ#",
      field: "enquiryId",
      sortable: true,
      filter: true,
      width: 125,
    },
    {
      headerName: "Lead Caption",
      field: "leadCaption",
      sortable: true,
      filter: true,
      width: 200,
    },
    {
      headerName: "Conversation Status",
      field: "conversationStatus",
      sortable: true,
      filter: true,
      width: 200,
    },
    {
      headerName: "Compliance Status",
      field: "complianceStatus",
      sortable: true,
      filter: true,
      width: 200,
    },
    {
      headerName: "Compliance Officer Remarks",
      field: "complianceOfficerRemarks",
      sortable: true,
      filter: true,
      width: 250,
    },
    {
      headerName: "Client Name",
      field: "clientName",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Client Email",
      field: "clientEmail",
      sortable: true,
      filter: true,
      width: 200,
    },
    {
      headerName: "Client Mobile No",
      field: "clientMobileNo",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Under Followup",
      field: "underFollowup",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Last Followup",
      field: "lastFollowUp",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Lead Date",
      field: "leadDate",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Assigned Date",
      field: "assignedDate",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "ReAssigned Date",
      field: "reassignedDate",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Call Not Connected Status",
      field: "callNotConnectedStatus",
      sortable: true,
      filter: true,
      width: 200,
    },
    {
      headerName: "Assignment with in one Hour",
      field: "assignmentWithinOneHour",
      sortable: true,
      filter: true,
      width: 200,
    },
    {
      headerName: "Lead Accepted Date",
      field: "leadAcceptedDate",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Enquiry Source",
      field: "enquirySource",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Reception Status",
      field: "receptionStatus",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Consultation Name",
      field: "consultationName",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Created By",
      field: "createdBy",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Lead Regeneration Count",
      field: "leadRegenerationCount",
      sortable: true,
      filter: true,
      width: 200,
    },
    {
      headerName: "Is Company Created",
      field: "isCompanyCreated",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Group Company Name",
      field: "groupCompanyName",
      sortable: true,
      filter: true,
      width: 200,
    },
    {
      headerName: "Referral Type",
      field: "referralType",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Enquiry Type",
      field: "enquiryType",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Call Not Connected Count",
      field: "callNotConnectedCount",
      sortable: true,
      filter: true,
      width: 200,
    },
  ];
}
