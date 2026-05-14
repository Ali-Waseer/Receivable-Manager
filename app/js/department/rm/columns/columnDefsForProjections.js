// columnDefsForProjections.js
var columnDefsForProjections = [
  {
    headerName: "S #",
    field: "serialNumber",
    sortable: true,
    filter: "agNumberColumnFilter",
    width: 100,
    minWidth: 100, 
    pinned: 'left',
  },
  // {
  //   headerName: "Actions",
  //   field: "actions",
  //   width: 120,
  //   pinned: 'left',
  //   cellRenderer: function (params) {
  //     const sharedata = {
  //       id: params.data.Projection_ID || params.data.id,
  //       companyId: params.data.Company_ID,
  //       companyName: params.data.Company_Name,
  //       projectionId: params.data.Projection_ID,
  //       projectionDate: params.data.Projection_Date,
  //       maintab: "CURRENT-MONTH-ACHIEVEMENT"
  //     };
      
  //     // You might want to create a specific action button generator for projections
  //     return `<div>${generateProjectionActionButtons(sharedata)}</div>`;
  //   },
  // },
  {
    headerName: "Projection ID",
    field: "Projection_ID",
    sortable: true,
    filter: "agTextColumnFilter",
    width: 200,
    minWidth: 200,
  },
  {
    headerName: "CRM Record ID",
    field: "CRM_Record_ID",
    sortable: true,
    filter: "agTextColumnFilter",
    width: 150,
    minWidth: 150,
    hide: true,
  },
  {
    headerName: "Company ID",
    field: "Company_ID",
    sortable: true,
    filter: "agTextColumnFilter",
    width: 130,
    minWidth: 130,
  },
  {
    headerName: "Company Name",
    field: "Company_Name",
    sortable: true,
    filter: "agTextColumnFilter",
    width: 220,
    minWidth: 150,
  },
  {
    headerName: "Parent Company",
    field: "Parent_Company",
    sortable: true,
    filter: "agSetColumnFilter",
    width: 180,
    minWidth: 150,
  },
  {
    headerName: "Projection Status",
    field: "Projection_Status",
    sortable: true,
    filter: "agSetColumnFilter",
    width: 150,
    minWidth: 150,
    cellStyle: function(params) {
      if (params.value === 'Paid' || params.value === 'Fully Paid') {
        return { color: 'green', fontWeight: 'bold' };
      } else if (params.value === 'Projected') {
        return { color: 'orange', fontWeight: 'bold' };
      } else if (params.value === 'Overdue') {
        return { color: 'red', fontWeight: 'bold' };
      }
      return null;
    },
  },
  {
    headerName: "Projection Date",
    field: "Projection_Date",
    sortable: true,
    filter: "agDateColumnFilter",
    width: 150,
    minWidth: 150,
    valueFormatter: function(params) {
      return params.value || 'N/A';
    },
  },
  {
    headerName: "Projection Day",
    field: "Projection_Day",
    sortable: true,
    filter: "agNumberColumnFilter",
    width: 130,
    minWidth: 150,
  },
  {
    headerName: "Projection Month",
    field: "Projection_Month",
    sortable: true,
    filter: "agSetColumnFilter",
    width: 150,
    minWidth: 150,
  },
  {
    headerName: "Projection Year",
    field: "Projection_Year",
    sortable: true,
    filter: "agNumberColumnFilter",
    width: 130,
    minWidth: 150,
  },
  {
    headerName: "Service Type",
    field: "Service_Type",
    sortable: true,
    filter: "agTextColumnFilter",
    width: 180,
    minWidth: 150,
  },
  {
    headerName: "Service Amount",
    field: "Service_Amount",
    sortable: true,
    filter: "agNumberColumnFilter",
    width: 150,
    minWidth: 150,
    cellRenderer: function(params) {
      const amount = parseFloat(params.value) || 0;
      return `<span style="font-weight: 500;">AED ${amount.toFixed(2)}</span>`;
    },
  },
  {
    headerName: "Paid Amount",
    field: "Paid_Amount",
    sortable: true,
    filter: "agNumberColumnFilter",
    width: 150,
    minWidth: 150,
    cellRenderer: function(params) {
      const amount = parseFloat(params.value) || 0;
      return `<span style="color: green; font-weight: 500;">AED ${amount.toFixed(2)}</span>`;
    },
  },
  {
    headerName: "Discount Amount",
    field: "Discount_Amount",
    sortable: true,
    filter: "agNumberColumnFilter",
    width: 150,
    minWidth: 150,
    cellRenderer: function(params) {
      if (params.value && params.value !== '') {
        const amount = parseFloat(params.value) || 0;
        return `<span style="color: orange;">AED ${amount.toFixed(2)}</span>`;
      }
      return '-';
    },
  },
  // {
  //   headerName: "Paid Discount",
  //   field: "Paid_Discount_Amount",
  //   sortable: true,
  //   filter: "agNumberColumnFilter",
  //   width: 140,
  //   cellRenderer: function(params) {
  //     const amount = parseFloat(params.value) || 0;
  //     return `<span style="color: green;">AED ${amount.toFixed(2)}</span>`;
  //   },
  // },
  // NEW COLUMN: Total Paid (Paid Amount + Paid Discount)
  {
    headerName: "Total Paid",
    field: "Total_Paid",
    sortable: true,
    filter: "agNumberColumnFilter",
    width: 140,
    minWidth: 140,
    cellRenderer: function(params) {
      const amount = parseFloat(params.value) || 0;
      return `<span style="color: green; font-weight: 600;">AED ${amount.toFixed(2)}</span>`;
    },
  },
  // NEW COLUMN: Pending Amount
  {
    headerName: "Pending Amount",
    field: "Pending_Amount",
    sortable: true,
    filter: "agNumberColumnFilter",
    width: 150,
    minWidth: 150,
    cellRenderer: function(params) {
      const amount = parseFloat(params.value) || 0;
      let color = 'black';
      if (amount > 0) color = 'red';
      else if (amount === 0) color = 'green';
      return `<span style="color: ${color}; font-weight: 600;">AED ${amount.toFixed(2)}</span>`;
    },
  },
  // NEW COLUMN: Section (Last 2 Months/Current Month/Next Month)
  // {
  //   headerName: "Period",
  //   field: "Section",
  //   sortable: true,
  //   cellStyle: { borderBottom: "1px solid #fff", borderRight: "1px solid #fff", overflowY: 'auto' },

  //   filter: "agSetColumnFilter",
  //   width: 150,
  //   cellRenderer: function(params) {
  //     let badgeClass = 'badge bg-secondary';
  //     let displayText = params.value || 'N/A';
      
  //     if (params.value === 'lastTwoMonths') {
  //       badgeClass = 'badge bg-warning text-dark';
  //       displayText = 'Last 2 Months';
  //     } else if (params.value === 'currentMonth') {
  //       badgeClass = 'badge bg-primary';
  //       displayText = 'Current Month';
  //     } else if (params.value === 'nextMonth') {
  //       badgeClass = 'badge bg-info';
  //       displayText = 'Next Month';
  //     } else if (params.value === 'all') {
  //       badgeClass = 'badge bg-success';
  //       displayText = 'All';
  //     }
      
  //     return `<span class="${badgeClass}">${displayText}</span>`;
  //   },
  // },
  {
    headerName: "Recurring Type",
    field: "Recurring_Type",
    sortable: true,
    filter: "agSetColumnFilter",
    width: 140,
    minWidth: 140,
  },
  {
    headerName: "Recurring Period",
    field: "Recurring_Period",
    sortable: true,
    filter: "agSetColumnFilter",
    width: 150,
    minWidth: 150,
  },
  {
    headerName: "RM Name",
    field: "RM_Name",
    sortable: true,
    filter: "agSetColumnFilter",
    width: 160,
    minWidth: 150,
  },
  {
    headerName: "CM Tax Name",
    field: "CM_Tax_Name",
    sortable: true,
    filter: "agSetColumnFilter",
    width: 160,
    minWidth: 150,
  },
  {
    headerName: "Client Manager",
    field: "Client_Manager_Name",
    sortable: true,
    filter: "agSetColumnFilter",
    width: 160,
    minWidth: 150,
  },
  {
    headerName: "Client Manager Tax",
    field: "Client_Manager_Tax",
    sortable: true,
    filter: "agSetColumnFilter",
    width: 170,
    minWidth: 150,
  },
  {
    headerName: "Consultant",
    field: "Consultant_Name",
    sortable: true,
    filter: "agSetColumnFilter",
    width: 160,
    minWidth: 150,
  },
  {
    headerName: "Write Off Reason",
    field: "Write_Off_Reason",
    sortable: true,
    filter: "agTextColumnFilter",
    width: 180,
    minWidth: 150,
    hide: true,
  },
  {
    headerName: "Payment Remarks",
    field: "Payment_Remarks",
    sortable: true,
    filter: "agTextColumnFilter",
    width: 180,
    minWidth: 150,
    hide: true,
  },
  {
    headerName: "Created Date",
    field: "Created_Date",
    sortable: true,
    filter: "agDateColumnFilter",
    width: 160,
    minWidth: 150,
  },
  {
    headerName: "Created By",
    field: "Created_By",
    sortable: true,
    filter: "agTextColumnFilter",
    width: 160,
    minWidth: 150,
  },
  {
    headerName: "Created By Role",
    field: "Created_By_Role",
    sortable: true,
    filter: "agSetColumnFilter",
    width: 170,
    minWidth: 150,
  },
  {
    headerName: "Last Modified",
    field: "Last_Modified_Date",
    sortable: true,
    filter: "agDateColumnFilter",
    width: 160,
    minWidth: 150,
  },
  {
    headerName: "Last Modified By",
    field: "Last_Modified_By",
    sortable: true,
    filter: "agTextColumnFilter",
    width: 160,
    minWidth: 150,
    hide: true,
  },
  {
    headerName: "Company Status",
    field: "Company_Status",
    sortable: true,
    filter: "agSetColumnFilter",
    width: 140,
    minWidth: 150,
  },
  {
    headerName: "Company CRM ID",
    field: "Company_CRM_ID",
    sortable: true,
    filter: "agTextColumnFilter",
    width: 150,
    minWidth: 150,
    hide: true,
  }
];

// If you need to export it for use in modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = columnDefsForProjections;
}