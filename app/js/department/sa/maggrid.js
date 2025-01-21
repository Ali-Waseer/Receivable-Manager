// Column definitions
const columnDefs = [
  {
    headerName: "Actions",
    field: "actions",
    cellRenderer: function (params) {
      const button = document.createElement("button");
      button.innerHTML = "Select";
      button.style.backgroundColor = "#eb6e12";
      button.style.color = "white";
      button.style.border = "none";
      button.style.padding = "2px 2px";
      button.style.margin = "5px";

      button.style.cursor = "pointer";
      button.style.borderRadius = "5px";
      button.style.width = "45px";
      button.style.height = "35px";
      button.addEventListener("click", function () {
        // alert(`Action on ${params.data.Partner_Name_Corporate_Name}`);
        const selectedRowData = params.node.data;
        console.log(selectedRowData);
        compliance.LoadShareHolderCorporateData(selectedRowData);
        compliance.ExistingDisableField();
        const modal = bootstrap.Modal.getInstance(
          document.getElementById("complianceModal")
        );
        modal.hide();
      });
      return button;
    },
  },

  { field: "Partner_Name_Corporate_Name", sortable: true, filter: true },
  { field: "Mobile", sortable: true, filter: true },
  { field: "Email", sortable: true, filter: true },
  { field: "ShareHolder_Corporate", sortable: true, filter: true },
  { field: "Nationality", sortable: true, filter: true },
  { field: "Passport_No", sortable: true, filter: true },
  { field: "Partner_Name_Corporate_Id", sortable: true, filter: true },
  { field: "Emirates_Id_Expiry", sortable: true, filter: true },
  { field: "Passport_Expiry_Date", sortable: true, filter: true },
  { field: "No_of_Share", sortable: true, filter: true },
  { field: "Remaining_Shares", sortable: true, filter: true },
  { field: "Compliance_Status", sortable: true, filter: true },
  { field: "Compliance_Comments_details", sortable: true, filter: true },
  { field: "Role_in_License", sortable: true, filter: true },
  { field: "Additional_Role", sortable: true, filter: true },
  { field: "Registration_License_Number", sortable: true, filter: true },
  { field: "Residing_Incorporation", sortable: true, filter: true },
  { field: "Exclude_SA", sortable: true, filter: true },
  { field: "DIFC_Client", sortable: true, filter: true },
  { field: "Company_Type", sortable: true, filter: true },
  { field: "DOB", sortable: true, filter: true },
  { field: "Gender", sortable: true, filter: true },
  { field: "Emirates_Id", sortable: true, filter: true },
  { field: "Remarks", sortable: true, filter: true },
  { field: "Created_By_name", sortable: true, filter: true },
  { field: "Created_By_id", sortable: true, filter: true },
  { field: "Country", sortable: true, filter: true },
  { field: "Created_Time", sortable: true, filter: true },
  { field: "id", sortable: true, filter: true },
];

const rowData = [];
window.gridApi = null;
// Grid options
const gridOptions = {
  columnDefs: columnDefs,
  rowData: rowData,
  defaultColDef: {
    sortable: true,
    filter: true,
    resizable: true,
  },

  // Add the onGridReady event handler
  onGridReady: function (params) {
    window.gridApi = params.api;
    // Add search functionality once grid is ready
    const searchInput = document.querySelector("#search");
    SearchpartnerData(
      "A",
      window.dom_complianceTypeShareorCorporate.value,
      function (updatedRowData) {
        const rowdatas = convertPartnerApiToAggridFormat(updatedRowData);
        // Update the grid with the new data
        params.api.setRowData(rowdatas);
      }
    );
    searchInput.addEventListener("input", function () {
      const searchText = this.value.toLowerCase();
      params.api.setQuickFilter(searchText);
      SearchpartnerData(
        searchText,
        window.dom_complianceTypeShareorCorporate.value,
        function (updatedRowData) {
          const rowdatas = convertPartnerApiToAggridFormat(updatedRowData);
          // Update the grid with the new data
          params.api.setRowData(rowdatas);
        }
      );
    });
  },
};

function showExsitingShareholder() {
  const gridDiv = document.querySelector("#myGrid");
  if (!document.querySelector("#myGrid .ag-root-wrapper")) {
    agGrid.createGrid(gridDiv, gridOptions);
  } else {
    window.gridApi?.setRowData([]);
  }

  const modal = new bootstrap.Modal(document.getElementById("complianceModal"));
  modal.show();
}
