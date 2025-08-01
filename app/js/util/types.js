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
window.formtype = "";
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
window.subcoloumndef = [];
window.gridApi = null;
window.subgridApi = null;
window.rowHeight = 150;
window.maintab = "MY-INQUIRY";

const FormType = Object.freeze({
  COMPANYDETAILS: "companydetails",
  OTHERFOLLOWUP: "otherfollowup",
  ADDORDERFORM: "AddOrderForm",
  VIEWDOCUMENTDETAILS: "ViewDocumentDetails",
  REQUESTDECLINE: "RequestDecline",
  COMPANYSHAREHOLDERLISTING: "CompanyShareholderListing",
  EDIT: "edit",
  VIEW: "view",
  DELETE: "delete",
});

// iconlist;

// Predefined icon variables
const PencilIcon_Edit = '<i class="fas fa-pencil-alt"></i>';
const EyeIcon_View = '<i class="fas fa-eye"></i>';
const QuestionIcon_Preq = '<i class="fas fa-question"></i>';
const AddIcon_Followup = '<i class="fas fa-plus-square"></i>';
const AddIcon_Qoutation = '<i class="fas fa-file-alt"></i>';
const AddUserIcon_Qoutation = '<i class="fas fa-user"></i>';
const AddUploadIcon_Qoutation = '<i class="fas fa-upload"></i>';
const AddcalcIcon_Viewing = '<i class="fas fa-calculator"></i>';
const AddmessageIcon_Requi = '<i class="fas fa-comment-dots"></i>';
const AddtickIcon_Compliance = '<i class="fas fa-check-circle"></i>';
const AddsynceIcon_Convert = '<i class="fas fa-sync-alt"></i>';
const AddNoteIcon_Nof = '<i class="fa fa-file-signature"></i>';
const AddchatIcon_review = '<i class="fas fa-comment-alt"></i>';
const AddsettingsIcon_assignlog = '<i class="fas fa-cogs"></i>';
const AddCardIcon_biscard = '<i class="fas fa-credit-card"></i>';
const AdddIconb_Payreminder = '<i class="fas fa-receipt"></i>';
const Download_icon = '<i class="fas fa-download"></i>';
