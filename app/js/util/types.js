//manage shares
window.mainurl =
  "https://creatorapp.zoho.com/flyingcolourbusinesssetups/fc-order-management/";
window.IsEditable = false;
window.totalshare = 0;
window.edit_noofshare = 0;
window.edit_oldfileid = null;
window.hasNewfileuploadedonEdit = false;
window.viewcompliance = null;
window.isFileUploaded = false;
window.uploadedFileid = "";

window.usertype = "";

window.paginationPageSizeSelector = [20, 50, 100, 200, 500, 1000, 2000];
window.currentpage = 0;
window.perPagecount = 20;
window.totalrow = 20;

window.dom_paginationPageSize = document.getElementById("page-size-top");
window.dom_pagination_status_details =
  document.getElementById("status_details");

window.dom_btn_filter_group = document.getElementById("btn_filter_group");
window.dom_spinnerbox = document.getElementById("spinnerbox");
window.coloumndef = [];
window.gridApi = null;
window.rowHeight = 150;
window.maintab = "MY-INQUIRY";

const FormType = Object.freeze({
  COMPANYDETAILS: "companydetails",
  OTHERFOLLOWUP: "otherfollowup",
  VIEWDOCUMENTDETAILS: "ViewDocumentDetails",
  REQUESTDECLINE: "RequestDecline",
  COMPANYSHAREHOLDERLISTING: "CompanyShareholderListing",
  EDIT: "edit",
  VIEW: "view",
  DELETE: "delete",
});
